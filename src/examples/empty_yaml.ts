import type { ConfigExample } from './index';

/** The empty configuration skeleton, asking for the engine version `engine`. */
export const emptyConfiguration = (engine: string) => `meta:
  engine: ${engine}
units:
points:
  zones:
    matrix:
outlines:
pcbs:
cases:
`;

/**
 * An empty Ergogen configuration skeleton.
 * This provides a starting point for creating a new keyboard layout from scratch.
 * @type {ConfigExample}
 */
const EmptyYAML: ConfigExample = {
  label: 'Empty YAML configuration',
  author: 'ceoloide',
  value: emptyConfiguration('4.3.0'),
};

export default EmptyYAML;
