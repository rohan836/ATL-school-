# Module 4: Introduction to Python — Teacher Guide

**Preparation:** Open [LESSON.html](LESSON.html) and [project tutorial](PROJECT/TUTORIAL.html). Open Jupyter with Python 3; keep the teacher solution notebook separate from the student starter. 

**Learning outcome:** Write a program that accepts two numbers and computes their sum, difference and product.

## Lecture 7 — First program

**00–05 · Curiosity:** Ask: How can we tell a computer to greet us?

**05–15 · Explain:** Python is a programming language. A statement gives an instruction. A string is text in quotes. Jupyter runs a selected cell with Shift+Enter.

**15–25 · Demonstrate:** Type print('Hello Class 5') and run it. Remove a quote to show a syntax error, then repair it.

**25–50 · Students practise:** Print three lines including a fictional character's name and a favourite subject.

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Have a partner check the solution.

**55–60 · Exit question:** What does print('7') display?

**Expected answer:** 7 as text.

**Misconception to address:** Python does not run every edited cell automatically.

## Lecture 8 — Variables and types

**00–05 · Curiosity:** Ask: How could we remember a score?

**05–15 · Explain:** Variables are names bound to values; numbers and text are different types. Assignment uses =. Arithmetic operates on numbers.

**15–25 · Demonstrate:** Trace score = 5, score = score + 2, print(score). Compare 2 + 3 with '2' + '3'.

**25–50 · Students practise:** Change fictional scores and predict output before running.

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Have a partner check the solution.

**55–60 · Exit question:** What is the score after score = 5 and score = score + 2?

**Expected answer:** 7.

**Misconception to address:** The = sign in Python assigns a value; it does not test equality.

## Lecture 9 — Input and calculation

**00–05 · Curiosity:** Ask: How can our program calculate different numbers each time?

**05–15 · Explain:** input returns text. int or float converts valid numeric text. Use +, -, * and / for calculations; division by zero is invalid.

**15–25 · Demonstrate:** Enter 8 and 2 into a calculator. Print sum 10, difference 6, product 16 and quotient 4.0. Explain the conversion.

**25–50 · Students practise:** Complete the calculator notebook, test new numbers and handle zero using the supplied safe example.

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Use the last project step as the independent challenge.

**55–60 · Exit question:** What is float('2.5') + 3?

**Expected answer:** 5.5.

**Misconception to address:** Adding two input strings joins text unless converted.

## Project facilitation

1. Open STARTER.ipynb in Jupyter. Run the first cell and read each line.
2. Replace the TODO values with numeric variables and calculate sum, difference and product.
3. Use float(input(...)) for two numbers. Print labelled results.
4. Test 8 and 2, 3 and 4, and a zero divisor. Compare with the expected output.

**Evidence:** Student demonstrates the working project, explains one decision and records one test or improvement. Use the course assessment rubric.
