use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn adjust_brightness_contrast(pixels: &mut [u8], brightness: f32, contrast: f32) {
    // pixels: RGBA
    let b = brightness; // -1..1
    let c = contrast;   // -1..1
    let factor = (259.0 * (c + 1.0)) / (255.0 * (1.0 - c));
    for i in (0..pixels.len()).step_by(4) {
        for j in 0..3 {
            let v = pixels[i + j] as f32;
            let v = factor * (v - 128.0) + 128.0 + b * 255.0;
            let v = v.clamp(0.0, 255.0) as u8;
            pixels[i + j] = v;
        }
    }
}

#[wasm_bindgen]
pub fn invert_colors(pixels: &mut [u8]) {
    for i in (0..pixels.len()).step_by(4) {
        pixels[i] = 255 - pixels[i];
        pixels[i + 1] = 255 - pixels[i + 1];
        pixels[i + 2] = 255 - pixels[i + 2];
    }
}