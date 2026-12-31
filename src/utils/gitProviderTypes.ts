export interface GitInjection {
  name: string;
  content: string;
}

export interface ErgogenWorkspaceBundle {
  config: string;
  footprints: GitInjection[];
  outlines: GitInjection[];
  templates: GitInjection[];
  configPath: string;
  rateLimitWarning?: string;
}

export interface GitProvider {
  fetchConfig(url: string): Promise<ErgogenWorkspaceBundle>;
}

export type GitFileItem =
  | { name: string; path: string; type: 'file' | 'dir' }
  // `commit` is the commit that the listed repository pins for the submodule.
  | { name: string; path: string; type: 'submodule'; commit: string };
