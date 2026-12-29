declare module 'ergogen';
declare module 'makerjs';
declare module 'ergogen/src/utils';
declare module 'ergogen/src/assert';
declare module 'ergogen/src/operation';
declare module 'ergogen/src/point';
declare module 'ergogen/src/prepare';
declare module 'ergogen/src/anchor';
declare module 'ergogen/src/filter';
declare module 'ergogen/src/svg';
declare module 'ergogen/src/io';
declare module 'ergogen/src/footprints';
declare module 'ergogen/src/footprints/*' {
  const footprint: { params: Record<string, unknown>; body: unknown };
  export default footprint;
}
declare module 'ergogen/src/outlines';
