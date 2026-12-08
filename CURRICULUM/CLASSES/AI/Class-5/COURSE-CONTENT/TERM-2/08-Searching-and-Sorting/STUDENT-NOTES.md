# Module 8: Searching & Sorting — Student Notes

Teach linear search, binary search on sorted data, comparing search steps, ordering values, swapping neighbouring items and visual bubble sort.

## Linear search

Linear search checks items one by one until a match is found or the list ends. Count comparisons and return a not-found result.

**Example:** Trace the search for 'Moon' in ['Sun','Tree','Moon','Sea']; three checks. Trace a missing title.

**Remember:** A missing item is not the same as an error in the algorithm.

**Try:** How many checks for Moon in that list?

## Binary search intuition

On sorted data, inspect the middle and discard the half that cannot contain the target. Repeat on the remaining range.

**Example:** Play higher/lower guessing with sorted number cards; trace target 7 in [1,3,5,7,9].

**Remember:** Binary search requires sorted data.

**Try:** Can binary search reliably work on a randomly ordered shelf?

## Sorting

Sorting orders items. In bubble sort, compare adjacent items and swap if out of order. Repeated passes move larger items to the end.

**Example:** Trace [4,1,3]: swap 4 and 1, then 4 and 3, producing [1,3,4].

**Remember:** Sorting changes order, not the items themselves.

**Try:** What is the sorted order of [5,2,4]?

## What I can do

Find a book by title and compare search and sorting approaches.

[Open project tutorial](PROJECT/TUTORIAL.html) · [Practice](PRACTICE/EXERCISES.md)
