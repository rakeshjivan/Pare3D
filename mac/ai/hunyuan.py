#!/usr/bin/env python3
"""Make a mesh of a picture with Tencent Hunyuan3D 2.1 (shape only), for Pare 3D.

Runs with the Python of the person's own install of the Apple Silicon version
(github.com/VladimirTalyzin/hunyuan3d-2.1-mac, MIT wrapper; the model and its
weights under the Tencent Hunyuan 3D 2.1 Community License). Pare 3D ships no
weights: they stay where the person downloaded them.

    python hunyuan.py --project ~/hunyuan3d-2.1-mac --input picture.png --output model.glb \
        [--steps 30] [--octree 256] [--guidance 5.0] [--seed 1234]

Prints one line per stage ("[pare] ..."), which the app shows as progress.
"""
from __future__ import annotations

import argparse
import gc
import os
import sys
import time
from pathlib import Path


def say(text: str) -> None:
    print(f"[pare] {text}", flush=True)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--project", required=True)
    parser.add_argument("--input", required=True)
    parser.add_argument("--output", required=True)
    parser.add_argument("--steps", type=int, default=30)
    parser.add_argument("--octree", type=int, default=256)
    parser.add_argument("--guidance", type=float, default=5.0)
    parser.add_argument("--seed", type=int, default=1234)
    args = parser.parse_args()

    project = Path(args.project).expanduser().resolve()
    repo = project / "Hunyuan3D-2.1"
    weights = project / "weights" / "Hunyuan3D-2.1"
    # The wrapper's backend module must come before torch: it sets the MPS fallback and memory settings.
    sys.path.insert(0, str(project))
    for sub in (repo, repo / "hy3dshape"):
        if sub.exists():
            sys.path.insert(0, str(sub))
    os.environ.setdefault("PYTORCH_ENABLE_MPS_FALLBACK", "1")
    os.environ.setdefault("PYTORCH_MPS_HIGH_WATERMARK_RATIO", "0.0")

    import backend as backend_mod  # noqa: E402  (the wrapper's own device detection)
    import compat_patches  # noqa: E402

    active = backend_mod.detect()
    compat_patches.apply(active)
    say(f"Running on {active.device}")

    import torch  # noqa: E402
    import trimesh  # noqa: E402
    from PIL import Image  # noqa: E402

    say("Separating the object from its background")
    image = Image.open(args.input)
    image = image.convert("RGBA")
    # A picture with no transparency gets its background taken away; a cut-out PNG is used as it is.
    alpha = image.getchannel("A")
    if alpha.getextrema()[0] == 255:
        try:
            from rembg import new_session, remove

            image = remove(image, session=new_session("u2net"))
        except Exception as error:  # the model still works on the whole picture
            say(f"Background kept ({type(error).__name__})")
    width, height = image.size
    side = max(width, height)
    canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    canvas.paste(image, ((side - width) // 2, (side - height) // 2), image)
    image = canvas.resize((512, 512), Image.LANCZOS)

    say("Loading the model")
    from hy3dshape.pipelines import Hunyuan3DDiTFlowMatchingPipeline  # noqa: E402

    compat_patches.patch_scheduler_timestep_lookup()
    pipeline = Hunyuan3DDiTFlowMatchingPipeline.from_pretrained(
        str(weights) if weights.exists() else "tencent/Hunyuan3D-2.1",
        subfolder="hunyuan3d-dit-v2-1",
        use_safetensors=False,
        variant="fp16",
        device=active.device,
        dtype=active.dtype,
    )
    # Tencent's .to() does not return the pipeline: called for its effect only.
    try:
        pipeline.to(active.device)
    except Exception:
        for name in ("model", "vae", "conditioner"):
            part = getattr(pipeline, name, None)
            if part is not None and hasattr(part, "to"):
                part.to(active.device)

    say("Shaping the mesh")
    started = time.time()
    generator = torch.Generator(device="cpu").manual_seed(args.seed)
    with torch.inference_mode():
        result = pipeline(
            image=image,
            num_inference_steps=args.steps,
            guidance_scale=args.guidance,
            octree_resolution=args.octree,
            generator=generator,
        )
    mesh = result[0] if isinstance(result, (list, tuple)) else result
    if not isinstance(mesh, trimesh.Trimesh):
        mesh = getattr(mesh, "mesh", mesh)
    del pipeline
    backend_mod.empty_cache(active)
    gc.collect()

    say("Saving the mesh")
    # Small loose bits and broken faces out first, as Hunyuan3D's own app does.
    try:
        from hy3dshape.postprocessors import DegenerateFaceRemover, FloaterRemover

        mesh = DegenerateFaceRemover()(FloaterRemover()(mesh))
    except Exception as error:
        say(f"Clean-up skipped ({type(error).__name__})")
    output = Path(args.output)
    output.parent.mkdir(parents=True, exist_ok=True)
    mesh.export(str(output))
    say(f"Done in {time.time() - started:.0f} s: {len(mesh.faces)} faces")
    return 0


if __name__ == "__main__":
    sys.exit(main())
