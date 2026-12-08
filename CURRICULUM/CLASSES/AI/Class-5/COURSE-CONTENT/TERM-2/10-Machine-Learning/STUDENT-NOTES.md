# Module 10: Machine Learning — Student Notes

Explain examples, features, labels, training and testing on new examples. Train a tiny image classifier, predict labels, count correct predictions and improve examples.

## Learning from examples

Training examples contain information and a label. A feature is a measurable clue. A model stores or learns a pattern. Testing must use new examples not used for training.

**Example:** Use two groups of coloured classroom objects. Show how an image becomes a tiny grid of colour values. A nearest-example model compares new features with labelled features.

**Remember:** A camera alone is not an AI model.

**Try:** Why should test photos be different from training photos?

## Train, test, improve

This project uses nearest-neighbour classification: compare a new image's features with stored labelled examples and choose the closest. Training stores examples; it does not understand objects like humans. Lighting and backgrounds can dominate features.

**Example:** Capture at least three examples per label from varied angles; train; test fresh photos. Record actual correct/total. Add diverse training examples, retrain, retest on fresh examples.

**Remember:** A high score on training photos is not proof of generalization.

**Try:** What might improve recognition of a pencil photographed in dim light?

## What I can do

Collect labelled images, train a simple local classifier and test unseen objects.

[Open project tutorial](PROJECT/TUTORIAL.html) · [Practice](PRACTICE/EXERCISES.md)
