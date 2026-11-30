---
title: Frequent questions
summary: Short answers to what people ask most, about saving, large models, fillets, AI and printing, each with the way to the full explanation.
contents: questions
---

Each answer is short and ends with the place in this guide that explains it in full. The search box at the top finds a question by any word in it.

## Saving and backups

### Where are my designs stored, and is there a cloud?

On your own computer: in the Mac, Windows or Linux app each design is a file in the app's own folder, and in a web browser it stays in the browser's storage. There is no account and no cloud, and nothing is uploaded; every change saves itself.

More: [Where your designs live](chapter:files-and-saving#where-your-designs-live)

### My designs are gone. What happened?

Designs live on one computer, and in a web browser in that one browser. They do not show on another computer, and in a browser they are gone when its data for the page was cleared. If you have a backup, {{ui:dashboard.restoreBackup}} on the start page brings the designs back, with their folders and pictures.

More: [Your designs, your backup](chapter:files-and-saving#your-designs-your-backup)

### How do I back up everything, also by itself into a folder?

{{ui:dashboard.backupAll}} on the start page packs all designs into one ZIP file. Automatic backup on the start page writes all designs into a folder you choose every few minutes while they change; a cloud folder keeps them safe off this computer too. Pare 3D also keeps earlier versions of each design by itself, but those stay on this computer, so they do not replace the ZIP or the backup folder.

More: [Where your designs live](chapter:files-and-saving#where-your-designs-live) and [Earlier versions](chapter:files-and-saving#earlier-versions)

### Which backup ZIPs do I need to keep?

Each ZIP from {{ui:dashboard.backupAll}} holds every design at that moment, with its folders and your custom shapes, so the newest one alone brings everything back. Older ZIPs are only needed for a design you have deleted since or for an older state of a design. Keeping the last few and one per month is plenty.

More: [Backing up and passing on](chapter:files-and-saving#backing-up-and-passing-on)

### How do I take a design to another computer or browser?

Save it as a .lyl file from the export window and open that file on the other computer from the start page. For all designs at once, use {{ui:dashboard.backupAll}} here and {{ui:dashboard.restoreBackup}} there; designs that are already present are not added twice.

More: [Backing up and passing on](chapter:files-and-saving#backing-up-and-passing-on)

### What happens when I clear the browser's data?

In a web browser, the designs stored there are deleted, and so are the earlier versions kept with them. The app keeps its designs on disk and is not affected. A ZIP from {{ui:dashboard.backupAll}}, your .lyl files and a backup folder on your disk are not touched. Back up first, then clear.

More: [Your designs, your backup](chapter:files-and-saving#your-designs-your-backup)

### How do I get back to an earlier state?

Undo goes back step by step. The history view shows every step with a slider without changing the design, and can make a new design from any of them. For a state from earlier today or last week, the list of earlier versions opens an old version as a new design and leaves the current one as it is.

More: [Looking back: the history view](chapter:select-and-arrange#looking-back-the-history-view) and [Earlier versions](chapter:files-and-saving#earlier-versions)

### Can STL and 3MF go straight into my project folder? And how do I get a download again?

In the app, and in Chrome and Edge, the first export of a design asks where to save, and later exports write into that same file without asking. Firefox and Safari always download. If you want a download every time, switch on {{ui:workspace.stlAsDownload}} in the settings.

More: [Exporting](chapter:files-and-saving#exporting)

### The save dialog closed and there is no file. Why?

The browser reports a dialog it could not use the same way as one you cancelled, and a file that a virus scanner blocks cannot be written either. The message at the top then offers {{ui:status.saveAsDownload}}, which puts the file into your downloads. To skip the dialog for good, switch on {{ui:workspace.lylAsDownload}} and {{ui:workspace.stlAsDownload}} in the settings.

More: [Backing up and passing on](chapter:files-and-saving#backing-up-and-passing-on)

## Installing and updates

### Is there an app to download?

Yes, for Mac, Windows and Linux, from the [Pare 3D releases page](https://github.com/rakeshjivan/Pare3D/releases/latest). It works without internet and only goes online to look for updates.

More: [Installing as an app](chapter:offline-and-install#installing-as-an-app)

### How does Pare 3D get updates?

By itself. A few seconds after it opens, and every few hours while it stays open, it looks for a newer build and downloads it in the background; the line at the top right of the start page says what it found. Open Pare 3D again, or click Reload there, and you are on it. Your open design is saved first. Restart your own AI client afterwards so it sees new tools.

More: [Updates](chapter:offline-and-install#updates)

### Why is my camera bar in two columns?

Because the 3D view is not tall enough for it in one column; in two, none of its buttons ends up under the bottom edge. Larger controls ({{ui:workspace.toolbarSize}}) need more height: in one column the bar wants a window about 1030 px tall with medium controls and about 1430 px with large ones. With {{ui:workspace.measureBar}} switched on, the bar is three buttons shorter and stays in one column from about 920 px with medium controls and about 1270 px with large ones.

More: [The camera bar](chapter:view-and-workplane#the-camera-bar)

## AI

### How do I let an AI design for me?

Open the AI panel in the app and type or say what you want; you can also drop in a picture. It runs on your own ChatGPT plan (sign in with ChatGPT) or on Gemini through Google Antigravity, so there are no API credits to pay. In a web browser the AI panel is not there.

More: [AI design in the app](chapter:ai-with-mcp#ai-design-in-the-app)

### Can my own AI program work in Pare 3D?

Yes, any program that speaks MCP, such as Claude Code, Claude Desktop, Codex or Antigravity. The bridge to the editor runs on your own computer, inside the app; a chat on a website or in a phone app cannot reach it.

More: [Your own AI client](chapter:ai-with-mcp#your-own-ai-client) and [Setting up](chapter:ai-with-mcp#setting-up)

### Gemini CLI no longer works – what now?

Since June 2026 Google no longer lets personal accounts use Gemini CLI. Pare 3D uses Google Antigravity's command-line tool `agy` instead; the AI panel shows how to install it and sign in.

More: [Gemini & Antigravity](chapter:ai-with-mcp#gemini-antigravity)

### Which data goes to the AI's provider?

What the AI reads: your request, a picture you add, the objects of the open design and the pictures of the view it takes. That goes to the provider of the AI you chose like anything else you type there. The bridge itself runs on your computer, and without an AI nothing leaves it. Meshes made from a picture are made on your own Mac.

More: [What the AI can do](chapter:ai-with-mcp#what-the-ai-can-do)

## Memory, speed and history

### Why does Pare 3D get slow with my STL?

An STL is a mesh of triangles, and a very large one makes the editor slower, takes a lot of memory and makes saving slow. Pare 3D says so after the import from 400,000 triangles in one mesh, or a million in the whole design. Simplify the mesh first, import only the parts you need, or build the part from Pare 3D's own shapes.

More: [Large meshes](chapter:files-and-saving#large-meshes)

### Why are steps missing from my history?

Two things shorten it. The setting {{ui:workspace.savedHistory}} keeps 100 steps per design unless you change it, and older ones are dropped. And when a design is too big to be saved with its whole history, Pare 3D saves it with half the steps, then half again, and tells you. The design itself is always saved whole.

More: [Saved history](chapter:view-and-workplane#saved-history)

### What do I do when the browser's storage is full?

Do not close or reload the tab: your newest changes are only there. Keep a copy first with the export as .lyl. Then make room: delete steps in the history view, remove designs you no longer need, or back them up and delete them.

More: [Your designs, your backup](chapter:files-and-saving#your-designs-your-backup)

### The design is not saved, although the storage is nearly empty. What now?

Then the storage it saves into refuses every write although there is room. Keep your designs first: this one with the export as .lyl, the others with {{ui:dashboard.backupAll}} on the start page. Check how much free space is left on the disk. In a web browser, delete the page's site data in the browser's settings, open Pare 3D again and bring everything back with {{ui:dashboard.restoreBackup}}.

More: [Your designs, your backup](chapter:files-and-saving#your-designs-your-backup)

### How large can a design be?

There is no single number; it depends on where the design is kept. In the app only your disk limits it. In a web browser, the browser sets the limit: Chrome and Edge let a site use up to 60 % of the disk. One design, as a .lyl or saved in one piece, can be up to 512 MB packed and 1 GB unpacked, and a single imported mesh up to about 3.3 million triangles. What makes a design big is mostly its history, as every step keeps its meshes.

More: [Backing up and passing on](chapter:files-and-saving#backing-up-and-passing-on)

### My design is too large to save. What now?

Its history and its meshes take too much room together. Pare 3D has already tried with fewer history steps before it says so. Delete the history in the history view, simplify the heaviest imported meshes, or save a .lyl with the current state only. The red note about it in the editor has the button {{ui:historyView.delete}}, so you need not open the history view for it. If the message says that one object is too big, a single mesh or an imported file is more than a project file can hold: then the history is not in the way, and only simplifying that mesh or taking the object out helps.

More: [Backing up and passing on](chapter:files-and-saving#backing-up-and-passing-on) and [Simplifying an imported mesh](chapter:files-and-saving#simplifying-an-imported-mesh)

### The browser has run out of memory. What helps?

This happens with meshes of millions of triangles, where one step needs more memory than a browser tab gets. Reduce the triangles of imported meshes with {{ui:editor.tool.simplify}}, close other tabs and try again. A shorter history helps as well when it happens while saving. The red note in the editor offers {{ui:historyView.delete}} for that.

More: [Large meshes](chapter:files-and-saving#large-meshes)

### A design opens very slowly or not at all. What can I do?

Mostly its history of undo steps has grown very large. {{ui:dashboard.openWithoutHistory}} in the design's menu on the start page reads only the current state; it deletes the earlier steps for good, so back the design up first if you want to keep them. An earlier version from the backups opens as a new design.

More: [Backing up and passing on](chapter:files-and-saving#backing-up-and-passing-on)

### Pare 3D stutters. Which settings help?

{{ui:workspace.fastMode}} in the settings switches off shadows, the edge lines on all bodies and the camera's inertia, and draws the view at screen resolution only. Large imported meshes are the other common cause.

More: [When Pare 3D feels slow](chapter:view-and-workplane#when-pare-3d-feels-slow)

### The editor stands still or computes for a long time. Wait or reload?

Wait first. Cuts, groups and edge work are computed in the background, and {{ui:status.computing}} shows while they run; long jobs such as hollowing stop by themselves with a message and change nothing. If the CAD kernel had to be restarted, the message says so and no reload is needed. Reloading is safe, because every change saves itself, with one exception: while the red notice {{ui:notice.designNotSavedTitle}} shows, export a .lyl first.

More: [When Pare 3D feels slow](chapter:view-and-workplane#when-pare-3d-feels-slow)

### The 3D view stays empty, or a message says it could not start. What now?

The browser could not start WebGL, which draws the 3D view. The cause lies in the browser or the graphics driver, not in your design, and your stored designs are not deleted. Close other tabs with 3D content and restart the browser, switch on hardware acceleration, allow WebGL if a privacy setting or an extension blocks it, and update the browser and the graphics driver. Another browser is a quick test.

More: [When Pare 3D feels slow](chapter:view-and-workplane#when-pare-3d-feels-slow)

## Imported models

### "Simplify mesh" or "Make exact": which one?

{{ui:editor.tool.simplify}} keeps a share of the triangles, so a heavy model gets lighter; it stays a mesh. {{ui:editor.tool.makeExact}} rebuilds a model made of planes, cylinders, cones and spheres as a real CAD body, so fillets and chamfers follow clean edges and a STEP export carries real faces. It takes up to 400,000 triangles; a figure or a scan stays a mesh. For a large technical part: simplify first, with {{ui:simplify.keepEdges}} on, then make it exact.

More: [Simplifying an imported mesh](chapter:files-and-saving#simplifying-an-imported-mesh) and [Making an imported mesh exact](chapter:files-and-saving#making-an-imported-mesh-exact)

### Why does a cut fail, or why is my mesh "not watertight"?

A body can only be cut when its surface is closed. If an imported mesh has gaps, Pare 3D names the part and the number of open edges and leaves it out. Small holes it closes itself; larger ones have to be repaired in the program the model came from or in a mesh repair tool. The print check shows which body is open.

More: [Checking the print](chapter:printing#checking-the-print)

### How do I import an SVG the right way?

An SVG comes in as a sketch body, 4 mm high, and its points can be changed in sketch mode. Type the width in millimetres into the import window before importing; without a number it keeps its own size. Outlines that cross themselves cannot become a solid and are left out and counted: join overlapping pieces and close the outlines in the drawing program, then import again. Outlines that do not build into an exact body bring the SVG in as a mesh, and the editor says so: a mesh has no fill settings and no {{ui:nameTag.makeLayers}}.

More: [Importing](chapter:files-and-saving#importing)

## Fillets and chamfers

### Why can a fillet not be applied?

Mostly it is too large for the place: it would run into the neighbouring faces, or the edge bends tighter than the radius. One or two millimetres less often do, and at sharp angles a fillet needs more room than its radius suggests. If the edges cannot be rounded together, take fewer at once; the edge in the way is drawn red. {{ui:edge.findLargest}} searches the size for you.

More: [Chamfering and filleting edges](chapter:edges-and-hollowing#chamfering-and-filleting-edges)

### Why are my fillets gone after I changed the sketch?

After {{ui:inspector.editSketch}} the body is built anew and has new edges. Pare 3D lays fillets and chamfers again on the edges that lie where the old ones lay, as long as the body has as many edges as before. With a corner more or fewer they are left out and the message says how many. Undo brings everything back.

More: [Making a body from it](chapter:sketches#making-a-body-from-it)

### Why can I not pick some edges of an imported model?

STL, OBJ and 3MF bring only triangles, and the edge tools work on meshes of up to 4,000 triangles. {{ui:editor.tool.makeExact}} turns a technical part into a real CAD body, on which a bore has one round rim that a fillet can follow. A STEP file brings exact geometry from the start.

More: [Making an imported mesh exact](chapter:files-and-saving#making-an-imported-mesh-exact)

## Groups, holes and sizes

### Why do holes become oval when I stretch a group?

A group that is resized stretches everything in it, as if it were drawn on rubber. Choose {{ui:inspector.groupResizeKeepParts}} under {{ui:inspector.groupResize}} in the group's settings: parts that reach across the group stretch, and holes and small parts keep their size and their distance to the nearer side.

More: [Resizing a group: keeping holes and small parts](chapter:solids-and-holes#resizing-a-group-keeping-holes-and-small-parts)

### Why does grouping fail, or why does the result have gaps?

Either a part is not closed, which the message names, or two parts almost meet without really touching. Ungroup, align the parts exactly or change a size or a position a little, and group again. Very dense meshes above the limit for cutting imported meshes are not joined at all.

More: [Grouping](chapter:solids-and-holes#grouping)

### How do I change one part inside a group?

Select the group and press [[E]], or double-click it. The parts then lie separately and can be changed; finishing builds the group again. Fillets and chamfers that were put on the whole group are lost when it is rebuilt.

More: [Editing a group](chapter:solids-and-holes#editing-a-group)

### How do I get one part back from an earlier state?

Open the history view, move the slider to the state that still had the part, click the part and choose {{ui:historyView.bringBack}}. A copy lands in the current design as it was and where it was, with the time in its name.

More: [Looking back: the history view](chapter:select-and-arrange#looking-back-the-history-view)

### How do I put a hole in the middle of a triangle?

{{ui:editor.tool.align}} centres on the box around a shape. On a triangle, the middle of that box is not the point that is the same distance from all three corners, which is where a shaft or a screw belongs. For a {{ui:shape.polygon}} with three equal sides, centre the hole with {{ui:editor.tool.align}} left to right and front to back, then move it by {{ui:prop.length}} divided by 6 towards the flat side that runs along {{ui:prop.width}}. Do this before you turn the triangle. All three sides are equal when {{ui:prop.length}} is {{ui:prop.width}} times 0.866: with a width of 30 mm that is a length of 25.98 mm, and the hole moves 4.33 mm.

More: [Placing and adjusting shapes](chapter:shapes#adding-a-shape)

### How tall is a body from a sketch, and how do I change that?

There is no separate step for pulling the outline up. {{ui:sketch.extrude}} only says what the outline becomes, and {{ui:sketch.finishSketch}} then builds the body 10 mm tall. Select it and change {{ui:prop.height}} in its properties, as with any other shape.

More: [Making a body from it](chapter:sketches#making-a-body-from-it)

## Printing and export

### STL, 3MF, OBJ or STEP: which one?

For the printer, 3MF or STL. 3MF keeps every body as a part with its name and colour; STL is one mesh in one colour. OBJ carries colours too. STEP is for other CAD programs: it holds the exact geometry with fillets and chamfers.

More: [Exporting](chapter:files-and-saving#exporting)

### How do my colours get into the slicer?

Export 3MF. Every body keeps its colour, and a body painted in several colours carries the paint on its faces. Bambu Studio and OrcaSlicer ask on opening how the colours map to your filaments. The export window lists the colours under {{ui:export.colors.title}}, numbered in the order the slicer makes them filaments 1, 2, 3 …: if colours come out swapped in the print, check which filament each number got. Two colours that look nearly alike still become two filaments, so keep colours that should share a filament exactly the same.

More: [Painting in several colours](chapter:shapes#painting-in-several-colours)

### My parts do not fit into each other. How much clearance do they need?

Usually 0.2 to 0.4 mm, depending on the printer. The fit test measures it: print the small plate with seven holes, find the tightest hole the pin still turns in, and enter that value as your printer's play. New lids, dovetails and threads then start from it.

More: [Your printer's play: the fit test](chapter:printing#your-printer-s-play-the-fit-test)

### Why does Pare 3D say a part does not fit the printer?

The part sticks out over the edge of the plate or is taller than the printer you chose can build. It is a hint only and can be closed. Pick your printer in the settings, or cut a part that is too large with {{ui:editor.tool.split}}.

More: [When something does not fit](chapter:printing#when-something-does-not-fit)

## About Pare 3D

### Is Pare 3D free, and may I sell what I design with it?

Pare 3D is free software under the AGPL-3.0 licence, without an account. The licence is about the program: whoever changes it and offers it to others over a network has to offer the source too. It sets no conditions for the models you make. Fonts and models you import keep their own licences.

More: [Running it yourself](chapter:offline-and-install#running-it-yourself)

### How do I report a bug or ask for something?

**Help › Send feedback** opens a page on GitHub where you can say what is hard, broken or missing. {{ui:editor.bugReport}} in the footer saves a ZIP with the design and a short text about the version; attach it there.

More: [Reporting a bug](chapter:files-and-saving#reporting-a-bug) and [Help and feedback](chapter:offline-and-install#help-and-feedback)
