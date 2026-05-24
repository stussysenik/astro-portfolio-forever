---
title: WebGPU Compute Shaders for Generative Art
publishedAt: "2026-04-10"
excerpt: "A deep dive into using WebGPU compute shaders for real-time generative art."
tags: ["webgpu", "graphics", "rust"]
---

## WebGPU Compute Shaders

WebGPU is the next-generation graphics API for the web. Unlike WebGL, it provides direct access to compute shaders, enabling GPU-accelerated computation beyond rendering.

### Getting Started

```rust
@group(0) @binding(0) var<storage, read> input: array<f32>;
@group(0) @binding(1) var<storage, read_write> output: array<f32>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
    output[id.x] = input[id.x] * 2.0;
}
```

This pattern unlocks real-time particle systems, fluid simulation, and neural network inference — all in the browser.
