# Sculta pipeline decision

We are using Sculta as the procedural asset producer for the game's rigid steampunk environment pieces. This avoids making the browser prototype depend on Blender and gives the later Godot production build a deterministic path from text source to GLB, preview PNG, and SVG blueprint.

The pipeline is intentionally split:

1. Author a small, named Sculta-Pipe scene in tools/sculta/.
2. Run tools/sculta/generate.ps1 to produce a scene GLB plus visual references.
3. Import the GLB into the Godot production project as a modular room or prop kit.
4. Keep gameplay state, enemy logic, and encounter rules in the TypeScript/Godot code rather than inside the modeling tool.

Sculta currently covers rigid geometry well: floors, walls, pipes, lamps, plates, gears, doors, and machine housings. It does not replace a character animation package. The production plan therefore uses Sculta for environment and prop generation while leaving animation and authored VFX to the engine or a later dedicated tool.

## License boundary

The upstream sculta-3d npm package and repository declare GPL-3.0-or-later. We invoke it only from the build-time tools folder and do not ship its runtime in the browser bundle. Recheck this decision before commercial distribution.
