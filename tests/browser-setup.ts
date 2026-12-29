// The setup of the tests that `pnpm test:browser` runs in Chromium. Unlike
// src/setupTests.tsx, it mocks nothing.
import '@testing-library/jest-dom/vitest';
import { configure } from '@testing-library/react';
import { beforeAll } from 'vitest';

// Monaco, WebGL and the workers load real files, which takes longer than the
// default of 1 second on a busy machine.
configure({ asyncUtilTimeout: 10_000 });

// They also update React when they are ready, and React warns about an update
// outside act() while this is on. Testing Library turns it on before the tests.
beforeAll(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: false });
});
