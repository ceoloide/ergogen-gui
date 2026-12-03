import * as makerjs from 'makerjs';
import * as ergogenUtils from 'ergogen/src/utils';
import * as ergogenAssert from 'ergogen/src/assert';
import * as ergogenOperation from 'ergogen/src/operation';
import * as ergogenPoint from 'ergogen/src/point';
import * as ergogenPrepare from 'ergogen/src/prepare';
import * as ergogenAnchor from 'ergogen/src/anchor';
import * as ergogenFilter from 'ergogen/src/filter';
import ergogenPkg from 'ergogen/package.json';
import { ENGINE_FEATURES, installedEngineVersion } from './engineRequirements';

/**
 * The svg module of the engine, or undefined in an engine older than Ergogen
 * 4.3.0, which added `src/svg.js`. A deployment may build with such an engine
 * (see DEVELOPMENT.md, "Deployment engine"), and a static import of a missing
 * file fails the build. A glob that matches no file gives an empty object. It
 * names the engine folder from the project root, not through the `ergogen`
 * alias: the build loads a file that the alias names, and fails when it is
 * missing.
 */
const ergogenSvg: typeof import('ergogen/src/svg') | undefined = Object.values(
  import.meta.glob('/node_modules/.ergogen-engine/src/svg.js', { eager: true })
)[0];

/**
 * Ergogen 4.3.0 moved SVG outlines from `utils.svg_paths_to_outline` to
 * `svg.outline`. Custom outlines saved or shared before then still call the
 * old helper, so `require('../utils')` keeps it on a copy of the module.
 */
const ergogenUtilsWithSvgOutline =
  'svg_paths_to_outline' in ergogenUtils || ergogenSvg === undefined
    ? ergogenUtils
    : {
        ...ergogenUtils,
        svg_paths_to_outline: (
          paths: string | string[],
          config: unknown,
          name: string,
          points: unknown,
          outlines: unknown,
          units: unknown
        ) => ergogenSvg.outline(paths)(config, name, points, outlines, units),
      };

/**
 * Custom require function that runs in the browser / worker context.
 * It resolves required modules to their pre-bundled or local references.
 */
const customRequire = (moduleName: string): unknown => {
  const cleanName = moduleName.replace(/^(\.\.\/|\.\/)+/, ''); // Remove leading '../' or './'

  if (cleanName === 'makerjs') {
    return makerjs;
  }
  if (
    cleanName === 'utils' ||
    cleanName === 'utils.js' ||
    cleanName.endsWith('/utils') ||
    cleanName.endsWith('/utils.js')
  ) {
    return ergogenUtilsWithSvgOutline;
  }
  if (
    cleanName === 'assert' ||
    cleanName === 'assert.js' ||
    cleanName.endsWith('/assert') ||
    cleanName.endsWith('/assert.js')
  ) {
    return ergogenAssert;
  }
  if (
    cleanName === 'operation' ||
    cleanName === 'operation.js' ||
    cleanName.endsWith('/operation') ||
    cleanName.endsWith('/operation.js')
  ) {
    return ergogenOperation;
  }
  if (
    cleanName === 'point' ||
    cleanName === 'point.js' ||
    cleanName.endsWith('/point') ||
    cleanName.endsWith('/point.js')
  ) {
    return ergogenPoint;
  }
  if (
    cleanName === 'prepare' ||
    cleanName === 'prepare.js' ||
    cleanName.endsWith('/prepare') ||
    cleanName.endsWith('/prepare.js')
  ) {
    return ergogenPrepare;
  }
  if (
    cleanName === 'anchor' ||
    cleanName === 'anchor.js' ||
    cleanName.endsWith('/anchor') ||
    cleanName.endsWith('/anchor.js')
  ) {
    return ergogenAnchor;
  }
  if (
    cleanName === 'filter' ||
    cleanName === 'filter.js' ||
    cleanName.endsWith('/filter') ||
    cleanName.endsWith('/filter.js')
  ) {
    return ergogenFilter;
  }
  if (
    cleanName === 'svg' ||
    cleanName === 'svg.js' ||
    cleanName.endsWith('/svg') ||
    cleanName.endsWith('/svg.js')
  ) {
    if (ergogenSvg === undefined) {
      throw new Error(
        `Cannot find module '${moduleName}': it needs Ergogen ${ENGINE_FEATURES.outlines} or later, and this site runs Ergogen ${installedEngineVersion()}`
      );
    }
    return ergogenSvg;
  }

  if (
    cleanName === 'package.json' ||
    cleanName.endsWith('/package.json') ||
    cleanName === 'packages.json' ||
    cleanName.endsWith('/packages.json')
  ) {
    return ergogenPkg;
  }

  throw new Error(`Cannot find module '${moduleName}' in worker context`);
};

/**
 * Compiles and instantiates a custom JavaScript injection module in the worker context.
 * Binds a custom `require` function to handle local module resolution.
 */
export const createInjectionModule = (injText: string): unknown => {
  const module_prefix = 'const module = {};\n\n';
  const module_suffix = '\n\nreturn module.exports;';

  const fn = new Function('require', module_prefix + injText + module_suffix);

  return fn(customRequire);
};
