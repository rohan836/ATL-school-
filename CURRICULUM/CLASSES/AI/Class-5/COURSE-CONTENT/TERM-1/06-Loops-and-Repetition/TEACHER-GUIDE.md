# Module 6: Loops & Repetition — Teacher Guide

**Preparation:** Open [LESSON.html](LESSON.html) and [project tutorial](PROJECT/TUTORIAL.html). Open Jupyter with Python 3; keep the teacher solution notebook separate from the student starter. 

**Learning outcome:** Use loops to automate patterns and explain when a loop ends.

## Lecture 12 — Repeat with for

**00–05 · Curiosity:** Ask: How would we print Hello ten times?

**05–15 · Explain:** A for loop visits items in a sequence. range(5) produces 0 to 4. Indented code runs once for each value.

**15–25 · Demonstrate:** Trace for i in range(4): print(i). Replace the count and predict the output.

**25–50 · Students practise:** Create a repeated star pattern and a multiplication table.

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Have a partner check the solution.

**55–60 · Exit question:** How many times does range(6) loop?

**Expected answer:** Six.

**Misconception to address:** range(4) does not include 4.

## Lecture 13 — Repeat until a condition changes

**00–05 · Curiosity:** Ask: How long should a robot keep walking toward a wall?

**05–15 · Explain:** A while loop repeats while its condition is true. Update a counter or condition so it can end. Infinite loops can freeze a program.

**15–25 · Demonstrate:** Trace count = 0; while count < 3: increment count. Predict each value and explain how to stop a notebook kernel.

**25–50 · Students practise:** Write a countdown with a changing counter; test a zero starting value.

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Have a partner check the solution.

**55–60 · Exit question:** Why does while count < 3 need count to change?

**Expected answer:** Otherwise the condition may remain true forever.

**Misconception to address:** A while loop does not stop merely because time passes.

## Lecture 14 — Draw using repetition

**00–05 · Curiosity:** Ask: How can a turtle draw a square with one repeated command?

**05–15 · Explain:** Repeated forward movement and turns create shapes. A square has four equal sides and four 90-degree turns. Use loops to compute a path.

**15–25 · Demonstrate:** Draw the first two sides on paper. The notebook's small SVG drawing helper shows the turtle path inside Jupyter without a separate window.

**25–50 · Students practise:** Build square and triangle drawings; change side length and repeat count.

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Use the last project step as the independent challenge.

**55–60 · Exit question:** What turn angle draws an equilateral triangle?

**Expected answer:** 120 degrees (external turn).

**Misconception to address:** A turn changes direction, not position.

## Project facilitation

1. Open the notebook and run the supplied draw helper (it displays SVG in Jupyter).
2. Use a for loop to repeat moving and turning. Start with a square: 4 sides, 90 degrees.
3. Change the side count to 3 and turn to 120 degrees; predict and run.
4. Add a hexagon and explain why its turn is 60 degrees.

**Evidence:** Student demonstrates the working project, explains one decision and records one test or improvement. Use the course assessment rubric.
