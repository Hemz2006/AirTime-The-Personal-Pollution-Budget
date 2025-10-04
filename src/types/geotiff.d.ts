declare module 'geotiff' {
  export interface GeoTIFF {
    getImage(): Promise<TIFFImage>;
  }

  export interface TIFFImage {
    getWidth(): number;
    getHeight(): number;
    getTiePoints(): number[][];
    readRasters(options?: { window?: [number, number, number, number] }): Promise<number[][]>;
  }

  export function fromArrayBuffer(arrayBuffer: ArrayBuffer): Promise<GeoTIFF>;
}
