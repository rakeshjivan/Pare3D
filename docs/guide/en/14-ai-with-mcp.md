---
title: Designing with Claude
summary: Connect Claude to Pare 3D, then ask it to build and change the design that is open while you watch.
---

Claude can design in Pare 3D. You ask in the Claude app, and Claude builds in the design that is open on your computer: it adds shapes, cuts holes, rounds edges, hollows parts, adds text and threads, looks at the result and fixes what is off. You watch it happen and can step in at any moment, because it is the same editor.

## Connect Claude

You need the Pare 3D app for Mac or Windows (build 141 or later) and the [Claude app](https://claude.com/download) on the same computer.

1. Open a design in Pare 3D and press **Connect Claude** in the top row.
2. Press **Add Pare 3D to Claude**. The Claude app opens and shows the Pare 3D extension.
3. Press **Install** there.
4. Start a new chat in Claude and ask for something, for example: "In Pare 3D, make a 60 × 40 × 25 mm box with rounded corners and a lid."

The first time, Claude asks whether it may use Pare 3D's tools. Once it has, the button in Pare 3D reads **Claude** with a green dot.

If nothing opens when you press the button, install the Claude app first. If the Claude app shows the extension but no tools, quit Claude and open it again.

> **Good to know:** Keep Pare 3D open with a design in it. Claude works on that design and cannot reach Pare 3D while it is closed. With several designs open, tell Claude which one by its name.

## What it costs

Nothing from Pare 3D. Claude runs on your own Claude plan and counts towards that plan's usage. There is no key to enter, and Pare 3D never sees your account.

## What to ask

- **A new part, with sizes.** "A holder for a 12 mm rod, 40 mm tall, with two M4 screw holes in the base."
- **A change to what is there.** "Make the walls 2 mm and round the top edges by 1 mm."
- **A model after a picture.** Add a photo or a sketch in Claude and say how big it should be. Claude builds it from shapes, so you get a model you can edit, not an exact copy.
- **Work on a mesh.** Bring an STL, OBJ, 3MF or GLB into the design as usual, then: "Scale it to 60 mm tall, flatten the base and add a 5 mm hole through the middle."
- **A check before printing.** "Is anything too thin to print? What needs supports?"
- **The file.** "Save it as an STL on my Desktop."

> **Tip:** Say what the part is for and give real dimensions. Claude then makes better choices about walls, clearances and fits.

Every step Claude takes is in the undo history: [[Ctrl+Z]] takes it back.

## Requests on the model

Put a note on the spot you mean ([[N]]) and tick {{ui:note.forAi}}. Ask Claude to look at your notes, and it reads the request together with the part the note is pinned to.

## What Claude sees

The connection between Claude and Pare 3D stays on your computer. What Claude reads, meaning the parts of the design, their sizes and pictures of the view, goes to Anthropic like anything else you put in a chat with Claude.

## Disconnect Claude

In the Claude app open the settings, go to the extensions and remove Pare 3D. Your designs stay as they are.

## Claude Code

Claude Code can use the same connection, also on Linux. Press **Connect Claude**, open **Using Claude Code?**, copy the line and run it once in Terminal. Then ask Claude Code to work in Pare 3D.

## The web version

Pare 3D in a web browser has no connection to Claude: it needs the app, whose own small server passes Claude's steps to the editor.
