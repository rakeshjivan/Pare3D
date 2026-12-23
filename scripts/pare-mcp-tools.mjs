// Pare 3D (build 141): the editor's tools as Claude gets them.
//
// The full tool list (layerling-mcp-tools.mjs) describes every setting of every shape: about half a megabyte, far more
// than a conversation should start with. Claude gets the tools a design usually needs in a short form, and two more:
// one that gives the full description of any tool, and one that runs any tool by name. The names start with pare_.

const CORE = [
  "read_scene", "list_objects", "select_objects", "delete_objects", "move_object", "create_shape", "update_object", "align_objects",
  "scale_objects", "lay_flat", "group_objects", "ungroup_objects", "boolean_cut", "intersect_objects", "separate_parts", "list_edges",
  "list_faces", "apply_edge_treatment", "hollow_object", "array_objects", "cut_out", "punch", "split_objects", "rename_project",
  "inspect_errors", "text_block", "check_print", "mate_faces", "offset_object", "shape_settings", "capture_image", "export_mesh",
  "import_file", "save_project",
];
// The settings of create_shape and update_object that keep their description; all others keep name and type.
const DESCRIBED = new Set([
  "kind", "id", "ids", "name", "color", "x", "y", "z", "elevation", "width", "depth", "height", "length", "diameter", "radius",
  "rotationX", "rotationY", "rotationZ", "hole", "sides", "segments", "wall", "wallThickness", "topRadius", "bottomRadius",
  "cornerRadius", "text", "fontSize", "teeth", "threadSize", "screwSize", "gridfinityType", "position", "settings",
]);

/** Parts Pare 3D leaves out (editorShared.ts, LEFT_OUT_KINDS): their kinds and settings are not offered. */
const LEFT_OUT_KINDS = new Set(["archPart", "windowFrame", "cagedLadder", "entryStairs", "gratingPlatform", "brick", "skadis"]);
const LEFT_OUT_SETTING = /^(archPart|windowFrame|cagedLadder|entryStairs|gratingPlatform|grating|brick|skadis)/;
const withoutLeftOut = (value) => {
  if (Array.isArray(value)) return value.filter((item) => typeof item !== "string" || !LEFT_OUT_KINDS.has(item)).map(withoutLeftOut);
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(Object.entries(value).filter(([key]) => !LEFT_OUT_KINDS.has(key) && !LEFT_OUT_SETTING.test(key)).map(([key, item]) => [key, withoutLeftOut(item)]));
};

const clip = (text, length) => (typeof text === "string" && text.length > length ? `${text.slice(0, length)}…` : text);

/** The editor's own names and words, as they read in Pare 3D. */
export const pareWords = (text) => (typeof text === "string" ? text.replace(/layerling_/g, "pare_").replace(/\b[Ll]ayerling\b/g, "Pare 3D") : text);
const pareWordsDeep = (value) => {
  if (Array.isArray(value)) return value.map(pareWordsDeep);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, pareWordsDeep(item)]));
  return pareWords(value);
};
export const editorToolName = (name) => (typeof name === "string" && name.startsWith("pare_") ? `layerling_${name.slice("pare_".length)}` : name);

function slimSchema(schema) {
  if (Array.isArray(schema)) return schema.map(slimSchema);
  if (!schema || typeof schema !== "object") return schema;
  const out = {};
  for (const [key, value] of Object.entries(schema)) {
    if (key === "examples") continue;
    if (key === "description" && typeof value === "string") out.description = clip(value, 160);
    else if (key === "enum") out.enum = value;
    else out[key] = slimSchema(value);
  }
  return out;
}

function shapeSchema(schema) {
  const properties = {};
  for (const [key, value] of Object.entries(schema.properties ?? {})) {
    const slim = {};
    if (value.type) slim.type = value.type;
    if (value.enum) slim.enum = value.enum;
    if (value.items) slim.items = value.items.type ? { type: value.items.type } : {};
    if (value.properties && DESCRIBED.has(key)) slim.properties = slimSchema(value.properties);
    if (DESCRIBED.has(key) && value.description) slim.description = clip(value.description, 200);
    properties[key] = slim;
  }
  return { type: "object", properties, ...(schema.required ? { required: schema.required } : {}) };
}

/** Pare 3D opens its own window: a tool that opens a browser on it has no place here. */
const LEFT_OUT = new Set(["layerling_open_editor"]);
const offered = (tools) => tools.filter((tool) => !LEFT_OUT.has(tool.name)).map((tool) => ({ ...tool, inputSchema: withoutLeftOut(tool.inputSchema) }));

/** The list Claude gets. */
export function pareTools(everyTool) {
  const tools = offered(everyTool);
  const core = new Set(CORE.map((name) => `layerling_${name}`));
  const list = tools.filter((tool) => core.has(tool.name)).map((tool) => ({
    name: pareWords(tool.name),
    description: pareWords(clip(tool.description, 900)),
    inputSchema: pareWordsDeep(tool.name === "layerling_create_shape" || tool.name === "layerling_update_object" ? shapeSchema(tool.inputSchema) : slimSchema(tool.inputSchema)),
  }));
  const others = tools.filter((tool) => !core.has(tool.name)).map((tool) => `${pareWords(tool.name)}: ${pareWords(clip(tool.description.split(/(?<=\.)\s/)[0], 150))}`);
  list.push({
    name: "pare_tool_help",
    description: "The full description and every setting of one tool, including the settings of pare_create_shape and pare_update_object listed there only by name. Call it before using a setting you have not seen described, and before pare_use_tool.",
    inputSchema: { type: "object", properties: { tool: { type: "string", description: "A tool name, such as pare_make_lid." } }, required: ["tool"] },
  });
  list.push({
    name: "pare_use_tool",
    description: `Runs any other editor tool by name. Look its settings up with pare_tool_help first. The other tools:\n${others.join("\n")}`,
    inputSchema: { type: "object", properties: { tool: { type: "string" }, arguments: { type: "object", description: "The tool's settings." } }, required: ["tool"] },
  });
  return list;
}

/** pare_tool_help and pare_use_tool answered or unwrapped; any other call under the editor's own name. */
export function resolvePareCall(everyTool, name, args) {
  const tools = offered(everyTool);
  if (name === "pare_tool_help") {
    const tool = tools.find((candidate) => candidate.name === editorToolName(args?.tool));
    if (!tool) throw new Error(`No tool called ${args?.tool}.`);
    return { answer: pareWordsDeep({ name: tool.name, description: tool.description, settings: tool.inputSchema }) };
  }
  const wanted = name === "pare_use_tool" ? String(args?.tool || "") : name;
  const given = name === "pare_use_tool" ? args?.arguments ?? {} : args ?? {};
  const tool = tools.find((candidate) => candidate.name === editorToolName(wanted));
  if (!tool) throw new Error(`No tool called ${wanted}.`);
  const kinds = [given.kind, given.kinds].flat().filter((kind) => typeof kind === "string");
  const leftOut = kinds.find((kind) => LEFT_OUT_KINDS.has(kind));
  if (leftOut) throw new Error(`Pare 3D has no shape of the kind ${leftOut}. Build it from other shapes.`);
  return { name: tool.name, args: given };
}

export const PARE_INSTRUCTIONS = `These tools control Pare 3D, a CAD app for 3D printing, on this person's computer. They build and change the design that is open in its editor, and the person watches it happen. Work in millimetres.

- Call pare_read_scene first to see what is there. If no design is open, ask the person to open Pare 3D and a design in it.
- The workplane (build plate) is the x-z plane; y points up. Each object has position.x and position.z on the plate, an elevation (height of its bottom above the plate), and width (x), depth (z) and height (y).
- Objects are solids or holes. A hole cuts away where it overlaps a solid once both are grouped (pare_group_objects) or with pare_boolean_cut. Make holes 0.2 to 0.4 mm larger than the part they take.
- pare_create_shape makes a part and pare_update_object changes one. pare_shape_settings with a kind gives the names, units and limits of its further settings (they go in settings): look them up before using ones you have not seen.
- Round or bevel edges with pare_list_edges, then pare_apply_edge_treatment; hollow with pare_hollow_object; repeat with pare_array_objects. Text, threads, gears, lids, hinges, organiser bins and many more have tools or shape kinds of their own: see pare_use_tool.
- Look at the result with pare_capture_image and compare it with what was asked; fix what is off. pare_inspect_errors helps when a step failed, pare_check_print before printing.
- Keep parts on the plate and printable (walls of 1.2 mm or more, a flat base) unless asked otherwise. Give parts short, clear names.
- From a picture: work out the main parts and proportions, build them part by part, and say that it is a model built after the picture, with its overall size.
- An imported mesh (STL, OBJ, 3MF, GLB) keeps its look: scale, cut, hollow or combine it, and do not rebuild it from shapes unless asked.
- Every change can be undone in Pare 3D, so go ahead without asking unless the request is unclear. Finish with one to three short sentences: what you made, with the main sizes.`;
