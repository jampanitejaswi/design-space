declare module '*.wasm' {
  const value: WebAssembly.Module
  export default value
}

declare module '../public/wasm/image_processor.js' {
  const init: () => Promise<any>
  export default init
  export const adjust_brightness_contrast: (data: Uint8ClampedArray, b: number, c: number) => void
  export const invert_colors: (data: Uint8ClampedArray) => void
}