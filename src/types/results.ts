/**
 * Shared result structures and case output definitions.
 */

interface DemoOutput {
  dxf?: string;
  svg?: string;
}

interface OutlineOutput {
  dxf?: string;
  svg?: string;
}

interface CaseOutput {
  jscad?: string;
  stl?: string | ArrayBuffer | Uint8Array | undefined;
}

interface PcbsOutput {
  [key: string]: string;
}

export interface Results {
  canonical?: unknown;
  points?: unknown;
  units?: unknown;
  demo?: DemoOutput;
  outlines?: Record<string, OutlineOutput>;
  cases?: Record<string, CaseOutput>;
  pcbs?: PcbsOutput;
  /** The Specctra DSN of each routed board, under the name of its source board. */
  pcbDsns?: Record<string, string>;
  /** The Specctra SES of each routed board, under the name of its source board. */
  pcbSess?: Record<string, string>;
  [key: string]: unknown;
}
