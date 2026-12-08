# Setup and teaching routine

## One-time setup

1. Download the repository ZIP from GitHub and extract it. Preserve the complete COURSE-CONTENT folder because browser projects share local assets. GitHub file previews do not run HTML scripts.
2. Install Python 3 and Jupyter on teacher-managed school laptops if not present. In a terminal, run `python -m pip install notebook` once, then `python -m notebook`. Open the extracted course folder in Jupyter. On some systems use `python3` instead of `python`.
3. Open INDEX.html in a browser for navigation. For camera activities run `python -m http.server 8000 --bind 127.0.0.1` from COURSE-CONTENT and visit http://localhost:8000/INDEX.html on that laptop. The camera is optional; use a local photo or keyboard fallback. Do not expose the server to the network.
4. Students copy starter files into their own working copy of the module. For HTML keep relative folder structure; open source with a text editor, edit, save and refresh. For notebooks use Shift+Enter to run each cell in order; restart kernel if a loop runs indefinitely.

## Every 60-minute lecture

| Minutes | Activity |
|---|---|
| 0–5 | Curiosity question |
| 5–15 | Explain using examples |
| 15–25 | Interactive demonstration |
| 25–50 | Students build or practise |
| 50–55 | Change one input or feature independently |
| 55–60 | Exit question and evidence |

Use pair programming when laptops are shared: driver types, navigator predicts and checks; switch roles. Keep solution files teacher-side until students attempt the task. Use reserve lectures for unfinished projects, revision or absent students. For Python, avoid requiring extra packages beyond Jupyter. For AI activities use fictional records, local object/hand images, no faces, no passwords, no external uploads. Stop camera after use. The generative AI exercise uses offline examples or a teacher-approved service; no student account or paid API required. The visual classifier is a teaching model and is sensitive to lighting and background.
