# Module 9: Functions & Debugging — Student Notes

Introduce named reusable functions, parameters, return values, test cases, syntax errors, runtime errors and logic errors. Trace variables to fix code.

## Reusable functions

A function is a named group of instructions. def defines it; calling runs it. Parameters receive inputs; return sends a result back.

**Example:** Define double(n) returning n*2. Trace double(3) and double(5). Contrast printing with returning.

**Remember:** Defining a function does not execute its body.

**Try:** What does double(4) return?

## Find and fix mistakes

Syntax errors break language rules; runtime errors happen during execution; logic errors produce wrong results. Test with known expected values.

**Example:** Fix a missing colon, explain division by zero, then fix a score function that subtracts points instead of adding.

**Remember:** A program that runs is not necessarily correct.

**Try:** Which type of error is returning 2+2 as 5?

## Build and test a mini-game

Separate checking an answer, calculating a score and showing feedback. Test correct, wrong and differently formatted input.

**Example:** Trace a number guessing game with fixed secret 7: guess 3 gives higher, guess 9 gives lower, guess 7 gives correct.

**Remember:** A random secret makes testing harder; use a fixed one first.

**Try:** What should guess 9 return if secret is 7?

## What I can do

Build a small game using reusable functions and verify it with test cases.

[Open project tutorial](PROJECT/TUTORIAL.html) · [Practice](PRACTICE/EXERCISES.md)
