# Module 10: Machine Learning — Teacher Guide

**Preparation:** Open [LESSON.html](LESSON.html) and [project tutorial](PROJECT/TUTORIAL.html). Open the browser project locally; give each group a copy of the starter. Prepare non-identifying object or hand images; test camera permissions and use file/keyboard fallback if needed.

**Learning outcome:** Collect labelled images, train a simple local classifier and test unseen objects.

## Lecture 23 — Learning from examples

**00–05 · Curiosity:** Ask: How do you recognize a pencil you have never seen before?

**05–15 · Explain:** Training examples contain information and a label. A feature is a measurable clue. A model stores or learns a pattern. Testing must use new examples not used for training.

**15–25 · Demonstrate:** Use two groups of coloured classroom objects. Show how an image becomes a tiny grid of colour values. A nearest-example model compares new features with labelled features.

**25–50 · Students practise:** Collect examples of two non-identifying objects using webcam or uploaded photos. Keep several images aside for testing.

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Have a partner check the solution.

**55–60 · Exit question:** Why should test photos be different from training photos?

**Expected answer:** To see whether the model works on new examples.

**Misconception to address:** A camera alone is not an AI model.

## Lecture 24 — Train, test, improve

**00–05 · Curiosity:** Ask: Why might a model confuse two objects?

**05–15 · Explain:** This project uses nearest-neighbour classification: compare a new image's features with stored labelled examples and choose the closest. Training stores examples; it does not understand objects like humans. Lighting and backgrounds can dominate features.

**15–25 · Demonstrate:** Capture at least three examples per label from varied angles; train; test fresh photos. Record actual correct/total. Add diverse training examples, retrain, retest on fresh examples.

**25–50 · Students practise:** Build a recognizer from the browser starter, configure labels and complete the testing record.

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Use the last project step as the independent challenge.

**55–60 · Exit question:** What might improve recognition of a pencil photographed in dim light?

**Expected answer:** Add varied training examples, then test new dim-light photos.

**Misconception to address:** A high score on training photos is not proof of generalization.

## Project facilitation

1. Open the tutorial locally. Allow camera access only if approved, or upload photos of objects (not people).
2. Choose two distinct object labels in STARTER.html. Capture at least three varied examples for each label and train.
3. Switch to a fresh object photo, click Predict, record expected and predicted labels; do five tests.
4. Improve examples and retrain. Compare new-test results; reset clears all examples.

**Evidence:** Student demonstrates the working project, explains one decision and records one test or improvement. Use the course assessment rubric.
