import { libraryShapeAssets, type ToolbarShapeAsset } from "@/lib/shapeCatalog";

/* Names the editor and its toolbars share: the events tools are opened with, the commands that stay awake in the history view, and the toolbar mode. Moved out of LayerlingEditor (build 55). */

/** Opens the design's Parameters window (build 37). */
export const OPEN_PARAMETERS_EVENT = "pare3d:parameters";
// Fork (build 30): the mesh check and Fill a hole, from the command search.
export const MESH_CHECK_EVENT = "pare3d:mesh-check";
export const FILL_HOLE_EVENT = "pare3d:fill-hole";
/** Fork (build 21): which library shapes are on show, so a new shape whose neighbour is missing still appears. */
/**
 * Build 141: parts Pare 3D leaves out of its library, the search and Claude's tools - model houses, toy bricks and
 * pegboard walls. A design that holds one still opens and shows it.
 */
export const LEFT_OUT_KINDS: ReadonlySet<string> = new Set(["archPart", "windowFrame", "cagedLadder", "entryStairs", "gratingPlatform", "brick", "skadis"]);
/** The shapes on offer, in the library's order. */
export const pareLibraryShapes: readonly ToolbarShapeAsset[] = libraryShapeAssets.filter((shape) => !LEFT_OUT_KINDS.has(shape.kind));
export const libraryShapeIds: ReadonlySet<string> = new Set(pareLibraryShapes.map((shape) => shape.id));

/** The commands of the search that stay awake in the history view: they change nothing in the design. */
export const HISTORY_VIEW_COMMANDS = new Set(["history", "export", "guide", "shortcuts"]);
export type ToolbarMode = "geometry" | "sketch";

/** Build 104: a window of the editor opened (its name in detail); the others close - one at a time. */
export const EDITOR_WINDOW_EVENT = "pare3d:editor-window";
