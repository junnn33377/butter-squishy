# Butter Squishy Brand Story Video — Production Sheet (32s, 16:9, 1080p)

Use these exact prompts and local **image-to-video reference frames** in **Google Veo 3 / Veo 2**, **Runway Gen-4**, or **Kling 2.0** so the Butter Squishy product shape, pastel butter yellow (`#F6D85B`), cobalt wrapper lettering (`4oz. SALTED BUTTER / NET WT. (113 G)`), and folded ends stay identical across every shot.

Save each generated clip into `video/clips/` as:
- `scene-01.mp4` (5s)
- `scene-02.mp4` (7s)
- `scene-03.mp4` (8s)
- `scene-04.mp4` (7s)
- `scene-05.mp4` (5s)

Optional audio files in `video/audio/`:
- `music.mp3` (cheerful, warm acoustic/lo-fi toy-brand bed, ~32s+)
- `sfx-squish.wav` (subtle soft foam compression sound)

Then run:
```bash
chmod +x video/assemble_brand_video.sh
./video/assemble_brand_video.sh
```

---

## Scene 1 — The Brand Introduction (0–5s)
- **Output file:** `video/clips/scene-01.mp4`
- **Reference image (Image-to-Video):** `assets/editorial-marble.jpg`
- **Prompt:**
  > Commercial tabletop product cinematography, 16:9, 24fps. Slow, smooth motorized dolly push-in on the exact matte pale-yellow rectangular 4 oz. "SALTED BUTTER" squishy toy resting on white marble beside a vintage butter knife and tiny ceramic salt bowl. Soft morning window sunlight casting gentle moving shadow rays, shallow depth of field, warm cream background tones. Keep the exact product shape, folded-wrapper ends, and blue lettering completely unchanged. No text overlays, no cuts, photorealistic.
- **Post-overlay (handled by `assemble_brand_video.sh`):** Subtle fade-in of real `assets/butter-squishy-logo.png`.

## Scene 2 — The Product Experience (5–12s)
- **Output file:** `video/clips/scene-02.mp4`
- **Reference image (Image-to-Video):** `assets/feat-slow-rise.jpg`
- **Prompt:**
  > Macro commercial product shot, 16:9, 24fps. Close-up of natural human hands gently pressing a thumb deep into the side of the exact matte pale-yellow "SALTED BUTTER" slow-rising polyurethane foam squishy stick on warm cream marble. Realistic soft foam compression and wrinkling, then the hand lifts away cleanly and the indentation glides slowly back up into a crisp rectangular block over 4 seconds. Soft warm daylight, shallow depth of field, authentic skin texture, zero gloss or liquid. Keep product proportions and text identical.
- **Audio:** Subtle soft air-foam squish SFX synced to press.

## Scene 3 — The Joy of Butter Squishy (12–20s)
- **Output file:** `video/clips/scene-03.mp4`
- **Reference image (Image-to-Video):** `assets/what-is-butter-squishy.jpg`
- **Prompt:**
  > Warm, natural lifestyle commercial shot, 16:9, 24fps. A happy young girl in a cozy cream knit sweater gently bends and squeezes the exact pale-yellow 4 oz. "SALTED BUTTER" squishy stick with both hands, smiling genuinely as she watches it slowly bounce back. Bright sunlit home room, soft blurred plants in the background, subtle handheld cinema breathing, realistic natural finger movement, product kept clearly in focus. No exaggerated expressions, no morphing text.

## Scene 4 — Product Details (20–27s)
- **Output file:** `video/clips/scene-04.mp4`
- **Reference image (Image-to-Video):** `assets/hero-butter.jpg`
- **Prompt:**
  > High-end studio macro tracking shot, 16:9, 24fps. Slow lateral slider pan across the exact matte pale-yellow "SALTED BUTTER" squishy resting on a white ceramic butter dish on warm cream linen. Show crisp folded-wrapper ends, soft velvety matte foam texture, and clean deep-blue baked-in wrapper lettering under soft golden studio light with gentle shadow shift. Shallow depth of field, editorial commercial grade.

## Scene 5 — Brand Closing (27–32s)
- **Output file:** `video/clips/scene-05.mp4`
- **Reference image (Image-to-Video):** `assets/flatlay-butter.jpg`
- **Prompt:**
  > Clean hero closing commercial shot, 16:9, 24fps. Gentle slow pull-back revealing the exact pale-yellow "SALTED BUTTER" squishy stick beside a cream notebook on a sunlit oak desk, with ample clean space for an end-card logo overlay. Warm cream and soft butter-yellow palette, calm natural sunlight, steady cinema camera.
- **Post-overlay (handled by `assemble_brand_video.sh`):** Original `assets/butter-squishy-logo.png` + `butter-squishy.net` URL in deep navy (`#153A8A`).

---

## Optional Short Voiceover (~20 words total)
- **Scene 1:** *"It looks like butter from the fridge."*
- **Scene 2:** *"Until you squeeze it."*
- **Scene 3:** *"Soft, quiet, and built for everyday smiles."*
- **Scene 5:** *"Official Butter Squishy. butter-squishy.net."*
