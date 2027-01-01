import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import styled, { createGlobalStyle } from 'styled-components';
import { loader, type Monaco } from '@monaco-editor/react';
import App from './App';
import { defineErgogenTheme } from './utils/monaco';
import { initAnalytics, trackError } from './utils/analytics';
import { theme } from './theme/theme';

// Initialize Google Analytics stub/consent synchronously before React renders
// so initial route effects never miss the first page_view hit.
initAnalytics();

/**
 * The main container for the entire application.
 * It sets up the basic flex layout, text color, and font for the app.
 */
const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  color: ${theme.colors.text};
  height: 100%;
  width: 100%;
  font-family: ${theme.fonts.body};
`;

const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html,
  body,
  #root {
    height: 100%;
    width: 100%;
    display: flex;
  }

  body {
    margin: 0;
    font-family: ${theme.fonts.body};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    color: ${theme.colors.text};
  }

  code {
    font-family: ${theme.fonts.code};
  }

  /*
   * KiCanvas paints an aqua :host background, and takes its height from its
   * width with an aspect ratio. This rule overrides both.
   */
  kicanvas-embed {
    background-color: transparent;
    height: 100%;
  }

  @media (max-width: 639px) {
    .show-config > .gutter,
    .show-config > div:last-of-type {
      display: none;
    }

    .show-config > div:first-of-type {
      width: 100% !important;
      padding-right: 0 !important;
    }

    .show-outputs > .gutter,
    .show-outputs > div:first-of-type {
      display: none;
    }

    .show-outputs > div:last-of-type {
      width: 100% !important;
      padding-left: 0 !important;
    }
  }
`;

// Serve the pinned editor and workers from this build, including under a base path.
loader.config({ paths: { vs: `${import.meta.env.BASE_URL}monaco/vs` } });
const renderApp = (monaco: Monaco) => {
  defineErgogenTheme(monaco);

  // This is the main entry point for the React application.
  // It sets up the root container and renders the main App component,
  // wrapping it with the router.
  const container = document.getElementById('root');
  const root = createRoot(container!); // createRoot(container!) if you use TypeScript
  root.render(
    <React.StrictMode>
      <BrowserRouter
        basename={
          import.meta.env.BASE_URL.startsWith('.')
            ? '/'
            : import.meta.env.BASE_URL
        }
      >
        <AppContainer>
          <GlobalStyle />
          <App />
        </AppContainer>
      </BrowserRouter>
    </React.StrictMode>
  );
};

loader
  .init()
  .then(renderApp)
  .catch((error: unknown) => {
    // Nothing is on screen yet, so there is no error state to show this in.
    trackError(
      error instanceof Error ? error : String(error),
      true,
      'unhandled_rejection'
    );
  });
