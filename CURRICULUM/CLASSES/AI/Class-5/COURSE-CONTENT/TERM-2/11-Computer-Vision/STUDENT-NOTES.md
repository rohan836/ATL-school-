# Module 11: Computer Vision — Student Notes

Teach pixels, RGB channels, camera frames, visual features and recognition. Use a tiny trained pose classifier to map gestures to game actions; discuss lighting and errors.

## How computers see

A digital image is a grid of pixels. Each RGB pixel has red, green and blue channel values between 0 and 255. A camera supplies frames, which are individual images.

**Example:** Use the RGB sliders and compare colours. Zoom a pixel grid. Show how changing background or brightness changes image values.

**Remember:** A pixel is a colour measurement, not a word like 'hand'.

**Try:** What RGB values represent pure red?

## Gesture-controlled game

Collect labelled hand poses left, right and stop against a plain background. A local nearest-example classifier estimates a pose from image features; map its label to movement. This is a simple demo, not robust hand tracking.

**Example:** Capture three varied samples per pose, train, then make a fresh pose. Press Predict/Move or enable live movement. Use arrows when camera is not available.

**Remember:** Gesture classification is different from precise hand landmark tracking.

**Try:** If the model predicts right when the hand shows left, what can you change?

## What I can do

Explain pixels and build a game controlled by a locally trained visual classifier or keyboard fallback.

[Open project tutorial](PROJECT/TUTORIAL.html) · [Practice](PRACTICE/EXERCISES.md)
