# Module 7: Working with Data — Teacher Guide

**Preparation:** Open [LESSON.html](LESSON.html) and [project tutorial](PROJECT/TUTORIAL.html). Open Jupyter with Python 3; keep the teacher solution notebook separate from the student starter. 

**Learning outcome:** Store and summarize a small fictional dataset using lists and dictionaries.

## Lecture 15 — Lists and useful summaries

**00–05 · Curiosity:** Ask: Do we need one variable for each score?

**05–15 · Explain:** A list stores an ordered collection. Indexing begins at zero. append adds an item. len counts values; sum adds numbers.

**15–25 · Demonstrate:** Use marks=[8,6,10]. Read marks[0], append 4, and compute len and sum. Ask which changes after append.

**25–50 · Students practise:** Create a list of fictional quiz scores and calculate the total and average.

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Have a partner check the solution.

**55–60 · Exit question:** What is marks[0] for [8,6,10]?

**Expected answer:** 8.

**Misconception to address:** Index 1 means the second element.

## Lecture 16 — Dictionaries and records

**00–05 · Curiosity:** Ask: How can we connect a subject with its mark?

**05–15 · Explain:** A dictionary stores key:value pairs. Keys identify values. Use values() to get the marks, and len to count subjects; average is total/count.

**15–25 · Demonstrate:** Use {'Math':8,'Science':6,'English':10}. Look up Math and calculate total 24 and average 8.

**25–50 · Students practise:** Build a fictional marks calculator; add one subject and recompute results.

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Use the last project step as the independent challenge.

**55–60 · Exit question:** What happens to the average after adding a mark of 8 to an average of 8?

**Expected answer:** It stays 8.

**Misconception to address:** Do not collect actual classmates' private marks.

## Project facilitation

1. Open STARTER.ipynb. Create a list of three invented marks.
2. Use sum and len to calculate an average, then append a mark.
3. Create a dictionary mapping subjects to marks.
4. Calculate total, average and highest mark; test another fictional record.

**Evidence:** Student demonstrates the working project, explains one decision and records one test or improvement. Use the course assessment rubric.
