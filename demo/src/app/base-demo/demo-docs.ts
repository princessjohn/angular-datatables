/** Markdown files shown on one example page. */
export interface DemoDocs {
  intro: string;
  html: string;
  /** TypeScript sample for datatables.net v2. */
  ts?: string;
  /** TypeScript sample for v1, also used when there is no separate v2 sample. */
  tsV1?: string;
  install?: string;
  installV1?: string;
}
