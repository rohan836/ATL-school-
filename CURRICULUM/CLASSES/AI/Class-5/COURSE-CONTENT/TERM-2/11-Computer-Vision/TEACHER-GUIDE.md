# Module 11: Computer Vision — Teacher Guide

**Preparation:** Open [LESSON.html](LESSON.html) and [project tutorial](PROJECT/TUTORIAL.html). Open the browser project locally; give each group a copy of the starter. Prepare non-identifying object or hand images; test camera permissions and use file/keyboard fallback if needed.

**Learning outcome:** Explain pixels and build a game controlled by a locally trained visual classifier or keyboard fallback.

## Lecture 25 — How computers see

**00–05 · Curiosity:** Ask: What happens when we zoom far into a picture?

**05–15 · Explain:** A digital image is a grid of pixels. Each RGB pixel has red, green and blue channel values between 0 and 255. A camera supplies frames, which are individual images.

**15–25 · Demonstrate:** Use the RGB sliders and compare colours. Zoom a pixel grid. Show how changing background or brightness changes image values.

**25–50 · Students practise:** Make three colours and describe their RGB values; inspect a non-identifying object image.

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Have a partner check the solution.

**55–60 · Exit question:** What RGB values represent pure red?

**Expected answer:** 255, 0, 0.

**Misconception to address:** A pixel is a colour measurement, not a word like 'hand'.

## Lecture 26 — Gesture-controlled game

**00–05 · Curiosity:** Ask: How can an image prediction become a game command?

**05–15 · Explain:** Collect labelled hand poses left, right and stop against a plain background. A local nearest-example classifier estimates a pose from image features; map its label to movement. This is a simple demo, not robust hand tracking.

**15–25 · Demonstrate:** Capture three varied samples per pose, train, then make a fresh pose. Press Predict/Move or enable live movement. Use arrows when camera is not available.

**25–50 · Students practise:** Configure labels in the starter, test left/right/stop, collect a star, and record failures. Camera is optional and no face or recording is needed.

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Use the last project step as the independent challenge.

**55–60 · Exit question:** If the model predicts right when the hand shows left, what can you change?

**Expected answer:** Use more varied labelled examples, steady lighting and a plain background; retest.

**Misconception to address:** Gesture classification is different from precise hand landmark tracking.

## Project facilitation

1. Open STARTER.html on localhost or HTTPS. If camera is unavailable, use keyboard buttons or upload gesture images.
2. Capture labelled examples for left, right and stop. Train the model.
3. Test new hand poses using Predict/Move; optionally enable live mode. Move the character to collect stars.
4. Change the mapping or step size in the starter configuration; verify all three commands and stop the camera.

**Evidence:** Student demonstrates the working project, explains one decision and records one test or improvement. Use the course assessment rubric.
