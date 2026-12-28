/**
 * Every code that the app reports with an error. docs/diagnostics.md explains
 * each code, and .agents/skills/ergogen-gui-diagnostics/SKILL.md tells an agent
 * how to repair it. tests/diagnostics-docs.test.ts fails when a code lacks a
 * section in either file.
 */

/**
 * `app` is a defect of the app or a limit of the browser. `config` is an error
 * in what the user gives the app: a configuration, or the link, file, or
 * repository that holds it.
 */
type DiagnosticKind = 'app' | 'config';

interface DiagnosticEntry {
  kind: DiagnosticKind;
  /** What went wrong. It is sent to analytics, so it holds no user data. */
  message: string;
  /** What the person who reads the console does next. */
  fix: string;
}

export const diagnosticCatalog = {
  GENERATION_WORKER_FAILED: {
    kind: 'app',
    message: 'The generation worker failed to load or threw an uncaught error.',
    fix: 'Reload the page. If the error comes back, report it with this console output.',
  },
  STL_WORKER_FAILED: {
    kind: 'app',
    message:
      'The STL conversion worker failed to load or threw an uncaught error.',
    fix: 'Reload the page. If the error comes back, turn off STL Preview in the settings and report the error with this console output.',
  },
  STL_CONVERSION_FAILED: {
    kind: 'app',
    message: 'The STL conversion worker could not convert a case.',
    fix: 'Check that the case has a closed outline and an extrusion. If it does, report the error with this console output.',
  },
  STL_PREVIEW_FAILED: {
    kind: 'app',
    message: 'The 3D preview of a case failed to render.',
    fix: 'Check that the browser has WebGL turned on. If the error comes back, turn off STL Preview in the settings and report the error with this console output.',
  },
  GENERATION_WORKER_TIMEOUT: {
    kind: 'app',
    message: 'The generation worker did not finish in time.',
    fix: 'Generate the configuration alone in the editor. If it finishes there, download fewer configurations at once.',
  },
  CONFIG_INVALID: {
    kind: 'config',
    message: 'Ergogen could not generate the configuration.',
    fix: 'Correct the configuration as the error under the editor says, then generate again.',
  },
  INJECTION_INVALID: {
    kind: 'config',
    message: 'A custom footprint or template could not be loaded.',
    fix: 'Correct or delete the custom footprint or template that the error names, then generate again.',
  },
  SHARE_LINK_INVALID: {
    kind: 'config',
    message: 'The app could not read the configuration in a share link.',
    fix: 'Copy the whole link again, or ask its sender for a new one.',
  },
  SHARE_LINK_COPY_FAILED: {
    kind: 'app',
    message: 'The browser did not let the app copy a share link.',
    fix: 'Select the link in the dialog and copy it by hand, or allow clipboard access for this site.',
  },
  REPOSITORY_LOAD_FAILED: {
    kind: 'config',
    message: 'The app could not load a configuration from a repository.',
    fix: 'Check the address of the repository, that it is public, and that it holds an Ergogen configuration, then load it again.',
  },
  LOCAL_FILE_LOAD_FAILED: {
    kind: 'config',
    message: 'The app could not load a configuration from a local file.',
    fix: 'Choose a YAML or JSON file, or a ZIP or EKB archive that holds a configuration, then load it again.',
  },
  AUTOROUTING_BOARD_INVALID: {
    kind: 'config',
    message: 'The autorouter could not read a PCB or its extra rules.',
    fix: 'Set the template of the PCB to kicad8, and correct the extra rules in the settings as the message beside the PCB says.',
  },
  AUTOROUTING_FAILED: {
    kind: 'app',
    message: 'The autorouter stopped before it routed a PCB.',
    fix: 'Reload the page and route the PCB again, with a longer time limit in the settings if it ran out of time. If the error comes back, report it with this console output.',
  },
  BULK_DOWNLOAD_FAILED: {
    kind: 'app',
    message: 'The app could not create the archive of the configurations.',
    fix: 'Download fewer configurations at once. If the error comes back, report it with this console output.',
  },
  CONFIG_STORAGE_FAILED: {
    kind: 'app',
    message:
      'The app could not read or write the configurations in the browser storage.',
    fix: 'Allow this site to store data, and free space if the storage is full. Do not clear the data of this site, because that deletes the configurations.',
  },
  SERVICE_WORKER_FAILED: {
    kind: 'app',
    message:
      'The browser did not register the service worker, so the app does not work offline.',
    fix: 'Allow this site to store data, then reload the page. Private windows can block service workers.',
  },
  UNCLASSIFIED: {
    kind: 'app',
    message: 'The app caught an error that has no diagnostic code.',
    fix: 'Report the error with this console output, so that a maintainer can give it a code.',
  },
} as const satisfies Record<string, DiagnosticEntry>;

export type DiagnosticCode = keyof typeof diagnosticCatalog;
