import { inspectorCardDefaults } from "../apps/web/src/lib/inspectorCardDefaults";

// Pare 3D starts with the settings' cards closed; the tests look for the fields inside Properties.
for (const card of ["properties", "gearTeeth", "gearHelix", "thread"]) inspectorCardDefaults[card] = true;
