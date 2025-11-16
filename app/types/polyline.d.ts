declare module '@mapbox/polyline' {
  const decode: (str: string) => number[][];
  const encode: (coords: number[][]) => string;
  export default { decode, encode };
}
