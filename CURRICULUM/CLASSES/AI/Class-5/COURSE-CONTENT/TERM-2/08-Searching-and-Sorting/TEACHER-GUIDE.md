# Module 8: Searching & Sorting — Teacher Guide

**Preparation:** Open [LESSON.html](LESSON.html) and [project tutorial](PROJECT/TUTORIAL.html). Open Jupyter with Python 3; keep the teacher solution notebook separate from the student starter. 

**Learning outcome:** Find a book by title and compare search and sorting approaches.

## Lecture 17 — Linear search

**00–05 · Curiosity:** Ask: How do you find a book on an unsorted shelf?

**05–15 · Explain:** Linear search checks items one by one until a match is found or the list ends. Count comparisons and return a not-found result.

**15–25 · Demonstrate:** Trace the search for 'Moon' in ['Sun','Tree','Moon','Sea']; three checks. Trace a missing title.

**25–50 · Students practise:** Write a loop to search fictional book titles and print found or not found.

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Have a partner check the solution.

**55–60 · Exit question:** How many checks for Moon in that list?

**Expected answer:** Three.

**Misconception to address:** A missing item is not the same as an error in the algorithm.

## Lecture 18 — Binary search intuition

**00–05 · Curiosity:** Ask: Can we guess a number between 1 and 100 with fewer questions?

**05–15 · Explain:** On sorted data, inspect the middle and discard the half that cannot contain the target. Repeat on the remaining range.

**15–25 · Demonstrate:** Play higher/lower guessing with sorted number cards; trace target 7 in [1,3,5,7,9].

**25–50 · Students practise:** Compare linear and binary search for several targets using the demo; use the notebook's guided binary function as extension.

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Have a partner check the solution.

**55–60 · Exit question:** Can binary search reliably work on a randomly ordered shelf?

**Expected answer:** No; sort the data first.

**Misconception to address:** Binary search requires sorted data.

## Lecture 19 — Sorting

**00–05 · Curiosity:** Ask: How would we arrange five books alphabetically?

**05–15 · Explain:** Sorting orders items. In bubble sort, compare adjacent items and swap if out of order. Repeated passes move larger items to the end.

**15–25 · Demonstrate:** Trace [4,1,3]: swap 4 and 1, then 4 and 3, producing [1,3,4].

**25–50 · Students practise:** Use sorted for a library list and trace a small bubble sort manually; implement guided swaps if ready.

**50–55 · Challenge:** Ask students to change an input or example and predict the result before testing. Use the last project step as the independent challenge.

**55–60 · Exit question:** What is the sorted order of [5,2,4]?

**Expected answer:** [2,4,5].

**Misconception to address:** Sorting changes order, not the items themselves.

## Project facilitation

1. Create a list of fictional book titles in the starter.
2. Search by looping and counting comparisons; test an absent title.
3. Sort titles using sorted and use the guided binary search function on that sorted list.
4. Compare checks for first, middle, last and absent titles. Explain when binary search helps.

**Evidence:** Student demonstrates the working project, explains one decision and records one test or improvement. Use the course assessment rubric.
