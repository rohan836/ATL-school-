# Module 9: Functions & Debugging — Teacher Guide

**Preparation:** Open [LESSON.html](LESSON.html) and [project tutorial](PROJECT/TUTORIAL.html). Open Jupyter with Python 3; keep the teacher solution notebook separate from the student starter. 

**Learning outcome:** Build a small game using reusable functions and verify it with test cases.

## Lecture 20 — Reusable functions

**00–05 · Curiosity:** Ask: What if the same calculation is needed five times?

**05–15 · Explain:** A function is a named group of instructions. def defines it; calling runs it. Parameters receive inputs; return sends a result back.

**15–25 · Demonstrate:** Define double(n) returning n*2. Trace double(3) and double(5). Contrast printing with returning.

**25–50 · Students practise:** Write add_points(score, points) and test it twice.

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Have a partner check the solution.

**55–60 · Exit question:** What does double(4) return?

**Expected answer:** 8.

**Misconception to address:** Defining a function does not execute its body.

## Lecture 21 — Find and fix mistakes

**00–05 · Curiosity:** Ask: Why might code run but give the wrong result?

**05–15 · Explain:** Syntax errors break language rules; runtime errors happen during execution; logic errors produce wrong results. Test with known expected values.

**15–25 · Demonstrate:** Fix a missing colon, explain division by zero, then fix a score function that subtracts points instead of adding.

**25–50 · Students practise:** Repair three supplied examples and write expected outputs before running.

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Have a partner check the solution.

**55–60 · Exit question:** Which type of error is returning 2+2 as 5?

**Expected answer:** A logic error.

**Misconception to address:** A program that runs is not necessarily correct.

## Lecture 22 — Build and test a mini-game

**00–05 · Curiosity:** Ask: How can we check all possible game outcomes?

**05–15 · Explain:** Separate checking an answer, calculating a score and showing feedback. Test correct, wrong and differently formatted input.

**15–25 · Demonstrate:** Trace a number guessing game with fixed secret 7: guess 3 gives higher, guess 9 gives lower, guess 7 gives correct.

**25–50 · Students practise:** Complete the game notebook, play it, then change the secret and retest.

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Use the last project step as the independent challenge.

**55–60 · Exit question:** What should guess 9 return if secret is 7?

**Expected answer:** Lower.

**Misconception to address:** A random secret makes testing harder; use a fixed one first.

## Project facilitation

1. Define feedback(guess, secret) returning 'Higher', 'Lower' or 'Correct'.
2. Use three known test cases before starting the game.
3. Create a short game loop with at most five guesses.
4. Change the secret or maximum guesses and test both winning and losing.

**Evidence:** Student demonstrates the working project, explains one decision and records one test or improvement. Use the course assessment rubric.
