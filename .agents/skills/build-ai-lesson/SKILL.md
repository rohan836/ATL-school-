---
name: build-ai-lesson
description: Facilitate ATL AI & Python sessions (Classes 5-9) using Term 1 (Contents 1-6) and Term 2 (Contents 7-12) from AI-CURRICULUM-CLASSES-5-TO-9.md and Class-<N>/CLASS-<N>-CURRICULUM.md.
---

# ATL AI & Python Lesson Skill

Use this skill when planning, updating, or facilitating any AI & Python session or project under `CURRICULUM/CLASSES/AI/`.

## 1. Required Reading First
1. Read `CURRICULUM/CLASSES/AI/AGENTS.md` and `CURRICULUM/CLASSES/AI/AI-CURRICULUM-CLASSES-5-TO-9.md`.
2. Read the target grade's `CLASS-<N>-CURRICULUM.md` and `SKILL.md` inside `CURRICULUM/CLASSES/AI/Class-<N>/`.

## 2. Curriculum File Rules
- **Master File:** Contains a distinct Class 5 foundation track and the unchanged shared curriculum for Classes 6–9.
- **Per-Class Files:** Mirror the appropriate master track verbatim: seven columns for Class 5, existing three columns for Classes 6–9.
- **Strict Separation & Zero Clutter:** Never add extra words to the curriculum files, never create `PROJECTS.md` files, and never reference external Electronics classes.
- **Regenerate HTML:** Run `python3 CURRICULUM/build_html.py` after Markdown edits.

- For Class 5, use `Class-5/COURSE-CONTENT/README.md` (within AI) and the module's ready-to-teach materials. Preserve authored interactive pages separately from Markdown reading copies.
