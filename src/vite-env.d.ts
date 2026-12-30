/// <reference types="vite/client" />

import type { DetailedHTMLProps, HTMLAttributes } from 'react';

declare global {
  interface ImportMetaEnv {
    /** The version of the app, which vite.config.mts computes. */
    readonly VITE_GUI_VERSION: string;
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'kicanvas-embed': DetailedHTMLProps<
        HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        controls?: string;
        controlslist?: string;
        theme?: string;
      };
      'kicanvas-source': DetailedHTMLProps<
        HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        type?: 'board';
      };
    }
  }
}
