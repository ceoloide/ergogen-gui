import React, { Suspense } from 'react';
import { Canvas, useThree, _roots } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import styled from 'styled-components';
import { theme } from '../../shared/theme/theme';
import * as THREE from 'three';
import { trackError } from '../../shared/analytics/analytics';
import { hasDebugFlag, logger } from '../../shared/platform/logger';

/**
 * Props for the StlPreview component.
 * @interface StlPreviewProps
 * @property {string} stl - The STL content as a string (ASCII or binary format).
 * @property {string} [aria-label] - An optional aria-label for the preview container.
 * @property {string} [data-testid] - An optional data-testid for testing purposes.
 */
interface StlPreviewProps {
  stl: string | ArrayBuffer | Uint8Array;
  'aria-label'?: string;
  'data-testid'?: string | undefined;
}

/**
 * A styled container for the Canvas to ensure proper sizing.
 */
const CanvasContainer = styled.div`
  width: 100%;
  height: 100%;
  background-color: ${theme.colors.backgroundLight};
`;

/**
 * Error boundary component for the Canvas
 */
class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error?: Error }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    logger.error('Canvas error:', error, errorInfo);
    trackError(error, false, 'canvas_renderer', 'STL_PREVIEW_FAILED');
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            color: theme.colors.text,
          }}
        >
          Error loading 3D preview:{' '}
          {this.state.error?.message || 'Unknown error'}
        </div>
      );
    }

    return this.props.children;
  }
}

/**
 * Keeps the canvas from reporting an error that a boundary in it caught. React
 * Three Fiber passes it to reportError, so analytics would record it as
 * unhandled, and also throws it to CanvasErrorBoundary, which records it. Canvas
 * takes no option for this, so this sets the callback of its React root. Render
 * it before the scene, so that it is in place when the scene throws.
 */
const IgnoreCaughtErrorReport: React.FC = () => {
  const canvas = useThree((state) => state.gl.domElement);
  const root = _roots.get(canvas);
  if (root) root.fiber.onCaughtError = () => {};
  return null;
};

/**
 * Debug display component for camera orientation
 */
const DebugDisplay: React.FC = () => {
  const { camera, controls } = useThree();
  const [orientation, setOrientation] = React.useState('');

  React.useEffect(() => {
    const updateOrientation = () => {
      const euler = new THREE.Euler().setFromQuaternion(
        camera.quaternion,
        'YXZ'
      );
      const pitch = THREE.MathUtils.radToDeg(euler.x).toFixed(2);
      const yaw = THREE.MathUtils.radToDeg(euler.y).toFixed(2);
      const roll = THREE.MathUtils.radToDeg(euler.z).toFixed(2);
      setOrientation(`Pitch: ${pitch}, Yaw: ${yaw}, Roll: ${roll}`);
    };

    if (controls) {
      (controls as OrbitControlsImpl).addEventListener(
        'change',
        updateOrientation
      );
      updateOrientation(); // Initial update
    }

    return () => {
      if (controls) {
        (controls as OrbitControlsImpl).removeEventListener(
          'change',
          updateOrientation
        );
      }
    };
  }, [camera, controls]);

  // Html renders into a React root of its own. When it mounts together with the
  // scene, the second mount of Strict Mode comes before React can unmount the
  // first root, and the overlay stays empty in development.
  if (!orientation) return null;

  return (
    <Html>
      <div
        style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          color: 'white',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          padding: '5px',
          borderRadius: '3px',
        }}
      >
        {orientation}
      </div>
    </Html>
  );
};

/**
 * Component to fit camera to the model. It does so again each time the canvas
 * changes size, until the user moves the camera. From then on the view of the
 * user stays, until another model loads.
 */
const CameraController: React.FC<{
  geometry: THREE.BufferGeometry | null;
}> = ({ geometry }) => {
  const { camera, size } = useThree();
  const controls = useThree(
    (state) => state.controls as OrbitControlsImpl | null
  );
  /** The model whose view the user has moved, if any. */
  const movedGeometryRef = React.useRef<THREE.BufferGeometry | null>(null);

  React.useEffect(() => {
    if (
      geometry &&
      geometry.boundingBox &&
      geometry !== movedGeometryRef.current
    ) {
      const perspectiveCamera = camera as THREE.PerspectiveCamera;
      const box = geometry.boundingBox;
      const boxSize = box.getSize(new THREE.Vector3());
      const boxCenter = box.getCenter(new THREE.Vector3());

      const customRotation = new THREE.Euler(
        THREE.MathUtils.degToRad(-23),
        THREE.MathUtils.degToRad(23),
        0,
        'YXZ'
      );
      const cameraDirection = new THREE.Vector3(0, 0, 1)
        .applyEuler(customRotation)
        .normalize();

      // Project box size onto the view plane of the fitted camera, as the
      // current one may still have the orientation that the user chose
      const cameraUp = new THREE.Vector3(0, 1, 0).applyEuler(customRotation);
      const cameraRight = new THREE.Vector3(1, 0, 0).applyEuler(customRotation);

      const projectedWidth =
        Math.abs(boxSize.x * cameraRight.x) +
        Math.abs(boxSize.y * cameraRight.y) +
        Math.abs(boxSize.z * cameraRight.z);
      const projectedHeight =
        Math.abs(boxSize.x * cameraUp.x) +
        Math.abs(boxSize.y * cameraUp.y) +
        Math.abs(boxSize.z * cameraUp.z);

      const fovInRadians = THREE.MathUtils.degToRad(perspectiveCamera.fov);
      const aspect = size.width / size.height;

      const distanceForWidth =
        projectedWidth / (2 * Math.tan(fovInRadians / 2) * aspect);
      const distanceForHeight =
        projectedHeight / (2 * Math.tan(fovInRadians / 2));

      const distance = Math.max(distanceForWidth, distanceForHeight) * 1.25;

      const cameraPosition = cameraDirection.multiplyScalar(distance);
      perspectiveCamera.position.copy(cameraPosition);
      perspectiveCamera.lookAt(boxCenter);
      perspectiveCamera.updateProjectionMatrix();

      if (!controls) return;
      // Undo a pan, and let the controls take over the fitted camera. This
      // update can report a change, so listen for those of the user after it.
      controls.target.copy(boxCenter);
      controls.update();
      const keepView = () => {
        movedGeometryRef.current = geometry;
      };
      controls.addEventListener('change', keepView);
      return () => controls.removeEventListener('change', keepView);
    }
    return undefined;
  }, [geometry, camera, size, controls]);

  return null;
};

/**
 * A React component that renders a 3D preview of an STL file.
 * It uses react-three-fiber and drei to provide a fully interactive 3D viewer
 * with rotate, pan, and zoom capabilities.
 *
 * @param {StlPreviewProps} props - The props for the component.
 * @returns {JSX.Element} A Canvas element that will contain the STL model.
 */
/**
 * Scene content with model and camera controller
 */
const SceneContent: React.FC<{ stl: string | ArrayBuffer | Uint8Array }> = ({
  stl,
}) => {
  const meshRef = React.useRef<THREE.Mesh>(null);
  const [geometry, setGeometry] = React.useState<THREE.BufferGeometry | null>(
    null
  );
  const [isDebug, setIsDebug] = React.useState(false);

  React.useEffect(() => {
    setIsDebug(hasDebugFlag());
  }, []);

  React.useEffect(() => {
    let createdGeometry: THREE.BufferGeometry | null = null;

    try {
      // Parse STL data
      const parseStl = (stlData: string | ArrayBuffer | Uint8Array) => {
        if (
          !stlData ||
          (typeof stlData === 'string' && stlData.trim() === '') ||
          (stlData instanceof ArrayBuffer && stlData.byteLength === 0) ||
          (ArrayBuffer.isView(stlData) && stlData.byteLength === 0)
        ) {
          logger.warn(
            '[StlPreview] Empty STL data received, returning empty geometry.'
          );
          return {
            vertices: new Float32Array(0),
            normals: new Float32Array(0),
          };
        }

        if (typeof stlData === 'string') {
          // Check if string starts with "solid" (ASCII STL)
          const trimmed = stlData.trim();
          const startsWithSolid = trimmed.toLowerCase().startsWith('solid');

          // Additional check: ASCII STL should contain "facet" keyword
          const hasRequiredKeywords =
            startsWithSolid &&
            (stlData.includes('facet') || stlData.includes('FACET'));

          if (hasRequiredKeywords) {
            return parseAsciiStl(stlData);
          } else {
            const buffer = new TextEncoder().encode(stlData).buffer;
            return parseBinaryStl(buffer);
          }
        } else {
          let buffer = stlData instanceof Uint8Array ? stlData.buffer : stlData;
          if (
            stlData instanceof Uint8Array &&
            (stlData.byteOffset !== 0 ||
              stlData.byteLength !== stlData.buffer.byteLength)
          ) {
            buffer = stlData.buffer.slice(
              stlData.byteOffset,
              stlData.byteOffset + stlData.byteLength
            );
          }
          return parseBinaryStl(buffer as ArrayBuffer);
        }
      };

      const parseAsciiStl = (stlString: string) => {
        const vertices: number[] = [];
        const normals: number[] = [];

        const patternVertex =
          /vertex\s+([\d.eE+-]+)\s+([\d.eE+-]+)\s+([\d.eE+-]+)/g;
        const patternNormal =
          /facet normal\s+([\d.eD+-]+)\s+([\d.eD+-]+)\s+([\d.eD+-]+)/g;

        let normalMatch;
        let vertexMatch;

        // Parse normals
        const normalMatches: [number, number, number][] = [];
        while ((normalMatch = patternNormal.exec(stlString)) !== null) {
          const [, x = '', y = '', z = ''] = normalMatch;
          normalMatches.push([parseFloat(x), parseFloat(y), parseFloat(z)]);
        }

        // Parse vertices
        let normalIndex = 0;
        while ((vertexMatch = patternVertex.exec(stlString)) !== null) {
          const [, x = '', y = '', z = ''] = vertexMatch;
          vertices.push(parseFloat(x), parseFloat(y), parseFloat(z));

          // Assign normal to each vertex (3 vertices per facet)
          const normal = normalMatches[normalIndex];
          if (normal) {
            normals.push(...normal);
          }

          // Move to next normal after 3 vertices
          if ((vertices.length / 3) % 3 === 0) {
            normalIndex++;
          }
        }

        return {
          vertices: new Float32Array(vertices),
          normals: new Float32Array(normals),
        };
      };

      const parseBinaryStl = (buffer: ArrayBuffer) => {
        const view = new DataView(buffer);

        // Validate minimum size for binary STL (80-byte header + 4-byte triangle count)
        if (buffer.byteLength < 84) {
          throw new Error(
            `Binary STL too small: ${buffer.byteLength} bytes (minimum 84)`
          );
        }

        // Skip 80-byte header and read triangle count
        const numTriangles = view.getUint32(80, true);

        // Calculate expected file size
        const expectedSize = 84 + numTriangles * 50; // header + count + (50 bytes per triangle)

        if (buffer.byteLength < expectedSize) {
          throw new Error(
            `Binary STL size mismatch: got ${buffer.byteLength} bytes, expected ${expectedSize}`
          );
        }

        const vertices = new Float32Array(numTriangles * 9);
        const normals = new Float32Array(numTriangles * 9);

        let offset = 84;
        let vOffset = 0;
        for (let i = 0; i < numTriangles; i++) {
          // Normal vector
          const nx = view.getFloat32(offset, true);
          const ny = view.getFloat32(offset + 4, true);
          const nz = view.getFloat32(offset + 8, true);

          // Unrolled inner loop for the three vertices using absolute offsets from current base offset
          // Vertex 1
          vertices[vOffset] = view.getFloat32(offset + 12, true);
          vertices[vOffset + 1] = view.getFloat32(offset + 16, true);
          vertices[vOffset + 2] = view.getFloat32(offset + 20, true);
          normals[vOffset] = nx;
          normals[vOffset + 1] = ny;
          normals[vOffset + 2] = nz;

          // Vertex 2
          vertices[vOffset + 3] = view.getFloat32(offset + 24, true);
          vertices[vOffset + 4] = view.getFloat32(offset + 28, true);
          vertices[vOffset + 5] = view.getFloat32(offset + 32, true);
          normals[vOffset + 3] = nx;
          normals[vOffset + 4] = ny;
          normals[vOffset + 5] = nz;

          // Vertex 3
          vertices[vOffset + 6] = view.getFloat32(offset + 36, true);
          vertices[vOffset + 7] = view.getFloat32(offset + 40, true);
          vertices[vOffset + 8] = view.getFloat32(offset + 44, true);
          normals[vOffset + 6] = nx;
          normals[vOffset + 7] = ny;
          normals[vOffset + 8] = nz;

          vOffset += 9;
          offset += 50; // Each triangle is exactly 50 bytes (12 normal + 36 vertices + 2 attribute count)
        }

        return {
          vertices,
          normals,
        };
      };

      const { vertices, normals } = parseStl(stl);

      // Validate parsed data
      if (vertices.length === 0) {
        trackError(
          'No vertices found in STL data',
          false,
          'canvas_renderer',
          'STL_PREVIEW_FAILED'
        );
        setGeometry(null);
        return;
      }

      // Create Three.js BufferGeometry
      const newGeometry = new THREE.BufferGeometry();
      newGeometry.setAttribute(
        'position',
        new THREE.BufferAttribute(vertices, 3)
      );
      newGeometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));

      // Center the geometry
      newGeometry.computeBoundingBox();
      newGeometry.computeBoundingSphere();

      if (newGeometry.boundingBox) {
        const center = new THREE.Vector3();
        newGeometry.boundingBox.getCenter(center);
        newGeometry.translate(-center.x, -center.y, -center.z);
      }

      createdGeometry = newGeometry;
      setGeometry(newGeometry);
    } catch (error) {
      trackError(
        error instanceof Error ? error : String(error),
        false,
        'canvas_renderer',
        'STL_PREVIEW_FAILED'
      );
      setGeometry(null);
    }

    return () => {
      createdGeometry?.dispose();
    };
  }, [stl]);

  if (!geometry) {
    return null;
  }

  const radius = geometry.boundingSphere?.radius || 10;
  // Dynamically calculate grid size and divisions based on model's bounding sphere
  const gridSize = Math.max(100, Math.ceil(radius / 25) * 50);
  const gridDivisions = gridSize / 5;

  return (
    <>
      <mesh ref={meshRef} geometry={geometry}>
        <meshStandardMaterial color={theme.colors.accent} />
      </mesh>
      {isDebug && <DebugDisplay />}
      {isDebug && geometry.boundingSphere && (
        <mesh>
          <sphereGeometry args={[geometry.boundingSphere.radius, 32, 32]} />
          <meshBasicMaterial color="red" transparent opacity={0.2} wireframe />
        </mesh>
      )}
      {isDebug && <gridHelper args={[gridSize, gridDivisions]} />}
      <CameraController geometry={geometry} />
    </>
  );
};

const StlPreview: React.FC<StlPreviewProps> = ({
  stl,
  'aria-label': ariaLabel,
  'data-testid': dataTestId,
}) => {
  return (
    <CanvasContainer aria-label={ariaLabel} data-testid={dataTestId}>
      <CanvasErrorBoundary>
        <Canvas camera={{ position: [50, 50, 50], fov: 30 }}>
          <IgnoreCaughtErrorReport />
          <Suspense fallback={null}>
            <ambientLight intensity={1.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <directionalLight position={[-10, -10, -5]} intensity={0.5} />
            <SceneContent stl={stl} />
            <OrbitControls makeDefault enableDamping={false} />
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>
    </CanvasContainer>
  );
};

export default StlPreview;
