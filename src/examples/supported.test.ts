import { describe, expect, it, vi } from 'vitest';
import { installedEngineVersion } from '../utils/engineRequirements';
import EmptyYAML from './empty_yaml';
import { exampleOptions } from './index';
import {
  isExampleSupported,
  requiredEngine,
  startingConfiguration,
  supportedExampleOptions,
} from './supported';

const labels = (groups: readonly { options: readonly { label: string }[] }[]) =>
  groups.flatMap((group) => group.options).map((example) => example.label);

const example = (value: string) => ({ label: 'Fixture', value });

describe('example engine requirements', () => {
  it('reads the requirement an example declares in meta.engine', () => {
    // Act / Assert
    expect(requiredEngine(example('meta:\n  engine: 4.3.0\n'))).toBe('4.3.0');
    expect(requiredEngine(example('meta:\n  engine: "4.3"\n'))).toBe('4.3');
    expect(requiredEngine(example('meta.engine: 4.4.0\n'))).toBe('4.4.0');
    expect(requiredEngine(example('points: {}\n'))).toBeUndefined();
    expect(requiredEngine(example(''))).toBeUndefined();
  });

  it('supports an example only on an engine that meets its requirement', () => {
    // Arrange
    const needsNewer = example('meta:\n  engine: 4.3.0\n');
    // Act / Assert
    expect(isExampleSupported(needsNewer, '4.3.0')).toBe(true);
    expect(isExampleSupported(needsNewer, '4.4.1')).toBe(true);
    expect(isExampleSupported(needsNewer, '4.2.1')).toBe(false);
    expect(isExampleSupported(needsNewer, '5.0.0')).toBe(false);
    expect(isExampleSupported(example('points: {}\n'), '4.2.1')).toBe(true);
  });

  it('reads the dotted top-level meta.engine key like the engine', () => {
    // Arrange
    const dotted = example('meta.engine: 4.4.0\n');
    // Act / Assert
    expect(isExampleSupported(dotted, '4.4.0')).toBe(true);
    expect(isExampleSupported(dotted, '4.3.0')).toBe(false);
  });

  it('supports an example whose requirement is not a string on no engine', () => {
    // Arrange: an unquoted 4.3 is a number, which makes the engine throw.
    const unquoted = example('meta:\n  engine: 4.3\n');
    // Act / Assert
    expect(requiredEngine(unquoted)).toBe(4.3);
    expect(isExampleSupported(unquoted, '4.3.0')).toBe(false);
    expect(isExampleSupported(unquoted, '9.9.9')).toBe(false);
  });

  it('asks for the canonical engine in every example, the empty one included', () => {
    // Arrange: setupTests fixes the version to the canonical engine, the one
    // that package.json pins.
    const canonical = installedEngineVersion();
    const examples = exampleOptions.flatMap((group) => group.options);
    // Act
    const asked = examples.map((example) => [
      example.label,
      requiredEngine(example),
    ]);
    // Assert
    expect(asked).toEqual(examples.map(({ label }) => [label, canonical]));
  });

  it('offers an older engine no example and no empty group', () => {
    // Act / Assert
    expect(supportedExampleOptions('4.2.1')).toEqual([]);
  });

  it('offers what the engine this build uses can generate by default', () => {
    // Arrange: setupTests fixes the canonical version; ask for an older one.
    vi.mocked(installedEngineVersion).mockReturnValueOnce('4.2.1');
    // Act / Assert
    expect(supportedExampleOptions()).toEqual([]);
  });

  it('starts the empty configuration on the canonical engine', () => {
    // Act
    const config = startingConfiguration(installedEngineVersion());
    // Assert
    expect(config).toBe(EmptyYAML.value);
  });

  it('starts an empty configuration that an older engine accepts', () => {
    // Act
    const config = startingConfiguration('4.2.1');
    // Assert
    expect(requiredEngine(example(config))).toBe('4.2.1');
    expect(config.replace('4.2.1', '4.3.0')).toBe(EmptyYAML.value);
  });

  it('offers every example on the canonical engine', () => {
    // Arrange: setupTests fixes the version to the canonical engine.
    const canonical = installedEngineVersion();
    // Act / Assert
    expect(labels(supportedExampleOptions(canonical))).toEqual(
      labels(exampleOptions)
    );
  });
});
