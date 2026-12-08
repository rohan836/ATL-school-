# Module 5: Decision Making — Teacher Guide

**Preparation:** Open [LESSON.html](LESSON.html) and [project tutorial](PROJECT/TUTORIAL.html). Open Jupyter with Python 3; keep the teacher solution notebook separate from the student starter. 

**Learning outcome:** Build a quiz that checks answers and updates a score using conditions.

## Lecture 10 — Conditions and branches

**00–05 · Curiosity:** Ask: What do you do at a red traffic light?

**05–15 · Explain:** A condition evaluates to True or False. Python uses == for equality and >, < for comparison. if selects a branch; else handles the other case. Indentation groups instructions.

**15–25 · Demonstrate:** Trace a traffic-light decision. In Python, compare score >= 5 and print the appropriate message.

**25–50 · Students practise:** Write a condition for an imaginary library rule (book returned on time or late).

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Have a partner check the solution.

**55–60 · Exit question:** Is 4 >= 5 true?

**Expected answer:** False.

**Misconception to address:** = assigns a value; == compares values.

## Lecture 11 — Quiz and combined conditions

**00–05 · Curiosity:** Ask: What if a game has more than two possible outcomes?

**05–15 · Explain:** elif checks another condition if earlier ones fail. and requires both conditions; or requires at least one. Normalize typed answers with strip and lower.

**15–25 · Demonstrate:** Trace answer = '  BLUE ' through strip().lower(); compare to 'blue'. Show how a score increases by one only for a correct answer.

**25–50 · Students practise:** Complete the school quiz notebook and add a new question; test correct and incorrect answers.

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Use the last project step as the independent challenge.

**55–60 · Exit question:** What does True and False produce?

**Expected answer:** False.

**Misconception to address:** Indentation and branch order affect the result.

## Project facilitation

1. Open STARTER.ipynb. Run the first condition example.
2. Ask one question using input, normalize it, and compare with the expected answer.
3. Use if/else to display feedback and increment score for correct answers.
4. Add a second question and a final score message; test all-correct and all-wrong runs.

**Evidence:** Student demonstrates the working project, explains one decision and records one test or improvement. Use the course assessment rubric.
