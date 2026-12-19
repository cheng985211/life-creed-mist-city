# Sculta asset pipeline

This folder uses Sculta as a build time replacement for Blender when we need repeatable mechanical and architectural meshes.

The first kit describes a Smoke Harbor prop blockout: a dock floor, warehouse wall, pipe bundle, gas lamp, ritual plate, and mooring gear. The source is declarative Sculta-Pipe; the outputs are ordinary GLB, PNG, and SVG files that the game can consume later.

## Generate

From this folder, run:

    ./generate.ps1

The script uses npx -y sculta-3d, so no global Blender or Rust install is required. It writes to generated/ and exports the whole named scene with --scene.

The generated GLB is an interchange asset for the eventual Godot build. The browser prototype remains 2D and does not bundle Sculta at runtime.

## Scope

Sculta is a good fit for rigid props, room modules, pipes, doors, machinery, sigils, collision meshes, and blueprint previews. Character rigging, skinning, skeletal animation, and final authored animation still need a separate tool or engine workflow.
