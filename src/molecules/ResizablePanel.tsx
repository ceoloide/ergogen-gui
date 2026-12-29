import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { theme } from '../theme/theme';

/**
 * Props for the ResizablePanel component.
 */
type ResizablePanelProps = {
  children: React.ReactNode;
  initialWidth?: number;
  minWidth?: number;
  maxWidth?: number | string;
  side?: 'left' | 'right';
  'data-testid'?: string;
  style?: React.CSSProperties;
};

/**
 * A resizable panel component with a drag handle.
 * Can be used as a left or right panel in a split layout.
 */
const ResizablePanel: React.FC<ResizablePanelProps> = ({
  children,
  initialWidth = 300,
  minWidth = 10,
  maxWidth = '100%',
  side = 'left',
  style,
  'data-testid': dataTestId,
}) => {
  const [width, setWidth] = useState(initialWidth);
  const isResizingRef = useRef(false);
  const startXRef = useRef(0);
  const startWidthRef = useRef(initialWidth);
  const containerRef = useRef<HTMLDivElement>(null);

  /**
   * Calculates the maximum width in pixels from the maxWidth prop.
   * Handles percentage strings, pixel strings, numbers, and defaults to Infinity.
   */
  const calculateMaxWidthPx = (maxWidthValue: number | string): number => {
    if (typeof maxWidthValue === 'string' && maxWidthValue.includes('%')) {
      const percentage = parseFloat(maxWidthValue) / 100;
      return window.innerWidth * percentage;
    } else if (
      typeof maxWidthValue === 'string' &&
      maxWidthValue.includes('px')
    ) {
      return parseFloat(maxWidthValue);
    } else if (typeof maxWidthValue === 'number') {
      return maxWidthValue;
    } else {
      return Infinity;
    }
  };

  // Handle resize
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizingRef.current) return;

      const deltaX =
        side === 'left'
          ? e.clientX - startXRef.current
          : startXRef.current - e.clientX;
      const newWidth = startWidthRef.current + deltaX;

      const maxWidthPx = calculateMaxWidthPx(maxWidth);
      const constrainedWidth = Math.max(
        minWidth,
        Math.min(newWidth, maxWidthPx)
      );
      setWidth(constrainedWidth);
    };

    const handleMouseUp = () => {
      if (!isResizingRef.current) return;
      isResizingRef.current = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isResizingRef.current) return;
      e.preventDefault();

      const touch = e.touches[0];
      if (!touch) return;
      const deltaX =
        side === 'left'
          ? touch.clientX - startXRef.current
          : startXRef.current - touch.clientX;
      const newWidth = startWidthRef.current + deltaX;

      const maxWidthPx = calculateMaxWidthPx(maxWidth);
      const constrainedWidth = Math.max(
        minWidth,
        Math.min(newWidth, maxWidthPx)
      );
      setWidth(constrainedWidth);
    };

    const handleTouchEnd = () => {
      if (!isResizingRef.current) return;
      isResizingRef.current = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd);
    window.addEventListener('touchcancel', handleTouchEnd);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
      if (isResizingRef.current) {
        isResizingRef.current = false;
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      }
    };
  }, [minWidth, maxWidth, side]);

  const handleResizeStart = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const pointer = 'touches' in e ? e.touches[0] : e;
    if (!pointer) return;
    isResizingRef.current = true;
    startWidthRef.current = width;
    startXRef.current = pointer.clientX;

    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  };

  return (
    <PanelContainer
      ref={containerRef}
      $side={side}
      style={{
        width: `${width}px`,
        ...style,
      }}
      data-testid={dataTestId}
    >
      {children}
      <ResizeHandle
        $side={side}
        onMouseDown={handleResizeStart}
        onTouchStart={handleResizeStart}
        data-testid={dataTestId && `${dataTestId}-resize-handle`}
      />
    </PanelContainer>
  );
};

const PanelContainer = styled.div<{ $side: 'left' | 'right' }>`
  position: relative;
  flex-shrink: 0;
  flex-grow: 0;
  height: 100%;
  overflow: visible;
  border-right: ${(props) =>
    props.$side === 'left' ? `1px solid ${theme.colors.border}` : 'none'};
  border-left: ${(props) =>
    props.$side === 'right' ? `1px solid ${theme.colors.border}` : 'none'};

  @media (max-width: 639px) {
    width: 100% !important;
    border-right: none;
    border-left: none;
  }
`;

const ResizeHandle = styled.div<{ $side: 'left' | 'right' }>`
  position: absolute;
  top: 0;
  ${(props) => (props.$side === 'left' ? 'right: -4px;' : 'left: -4px;')}
  width: 8px;
  height: 100%;
  cursor: col-resize;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: auto;
  transition:
    height 0.2s cubic-bezier(0.2, 1.7, 0.3, 1) var(--transition-delay),
    background-color 0.2s ease var(--transition-delay);
  --active-color: ${theme.colors.accent};
  --transition-delay: 0s;

  &:hover {
    --transition-delay: 0.05s;
  }

  &:hover::before,
  &:hover::after {
    background-color: var(--active-color);
  }

  &:hover::after {
    height: 64px;
  }

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 3px;
    height: 48px;
    background-color: color-mix(
      in srgb,
      ${theme.colors.resizeHandleTint} 10%,
      transparent
    );
    transition:
      height 0.2s cubic-bezier(0.2, 1.7, 0.3, 1) var(--transition-delay),
      background-color 0.2s ease var(--transition-delay);
    pointer-events: none;
    box-shadow:
      0 -8px 0 0 ${theme.colors.backgroundLight},
      0 8px 0 0 ${theme.colors.backgroundLight};
    opacity: 1;
    border-radius: 99px;
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    width: 1px;
    height: 100%;
    background-color: transparent;
    transform: translateX(-50%);
    transition: background-color 0.2s ease var(--transition-delay);
    pointer-events: none;
  }

  @media (max-width: 639px) {
    display: none;
  }
`;

export default ResizablePanel;
