// A global setup of the Playwright configuration of `pnpm verify`. Playwright
// runs it once every server answers, before a journey starts.
import { markPhase } from './proof.mts';

export default function serversReady() {
  const buildDir = process.env.VERIFY_BUILD_DIR;
  if (buildDir !== undefined) markPhase(buildDir, 'servers-ready');
}
