# Math Star Quest

Math Star Quest is a polished static math practice app for Year 5-6 students. It turns curriculum-style practice into a bright, kid-friendly quiz experience with timed sessions, topic choices, instant feedback, high scores, and trophy rewards.

The app was built with Codex using GPT-5.6 as a rapid product and implementation partner: Codex helped turn a rough learning-game idea into a working frontend, expand the question bank, refine the UX through multiple iterations, add Windows launch support, and verify the core quiz flows.

## What It Does

- Lets a student choose a 20, 25, or 30 minute quiz.
- Uses exact quiz lengths by time option:
  - 20 minutes: 12 questions
  - 25 minutes: 15 questions
  - 30 minutes: 18 questions
- Includes 306 multiple-choice Year 5-6 maths questions.
- Offers featured catalogues: Rainbow Mix, Number Power, and Shape Lab.
- Offers focused topic tiles including place value, operations, fractions, decimals, measurement, geometry, factoring, exponents, data, and algebra.
- Shows instant answer feedback with short explanations.
- Shows a pop-up result celebration with time spent, stars earned, and quiz topic.
- Saves high scores locally in the browser.
- Includes an animated Trophy Room popup.
- Unlocks a Triple Star Trophy after 3 completed 100% timed quizzes in a row.
- Runs fully offline as a static HTML/CSS/JavaScript app.

## File Structure

```text
.
|-- index.html                      # App shell and screens
|-- README.md                       # Setup, project notes, and hackathon context
|-- SUBMISSION.md                   # Draft Devpost-style submission copy and demo script
|-- LICENSE                         # MIT license
|-- src
|   |-- app.js                      # Quiz flow, timer, scoring, localStorage
|   |-- questions.js                # Quest metadata and 306-question bank
|   `-- styles.css                  # Kid-friendly retro visual design
`-- windows
    |-- Launch Math Star Quest.bat
    |-- Create Desktop Shortcut.bat
    |-- Create Desktop Shortcut.ps1
    `-- README-Windows.txt
```

## Run It

Open `index.html` in any modern browser.

No install step, build step, server, account, or internet connection is required.

Optional local server:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Windows Desktop Shortcut

On a Windows machine:

1. Copy this whole project folder to the computer.
2. Open the `windows` folder.
3. Double-click `Create Desktop Shortcut.bat`.
4. Use the new `Math Star Quest` desktop shortcut to open the app.

The shortcut opens `index.html` in the default browser. It does not require an installed web server.

## Sample Data

The sample learning content is included in `src/questions.js`.

It contains:

- 20 total quest choices.
- 3 featured catalogues.
- 17 focused topics.
- 306 multiple-choice questions.
- Explanations for each answer.

## How Codex Accelerated The Workflow

Codex helped with:

- Turning the initial idea into a clear Version 1 product scope.
- Scaffolding a maintainable static app structure.
- Generating and organizing the Year 5-6 question bank.
- Iterating on the interface based on feedback.
- Adding localStorage high scores and trophy persistence.
- Creating Windows launcher and desktop shortcut helper scripts.
- Running syntax checks and smoke tests after changes.
- Using browser verification to inspect the app flows and UI states.

Key technical decisions made during the build:

- Use plain HTML/CSS/JavaScript so the app is easy to run on school or family computers.
- Keep question data separate from app logic for easier expansion.
- Store high scores and trophies with localStorage so no backend is needed.
- Use compact square quest tiles to reduce scrolling.
- Use a Windows batch/PowerShell helper so non-technical users can create a desktop shortcut.

## Verification

The core scripts can be checked with:

```bash
node --check src/app.js
node --check src/questions.js
```

During development, the app was also smoke-tested for:

- Quest grid rendering.
- 20, 25, and 30 minute quiz lengths.
- Quiz completion and result popup.
- High Score Board page navigation.
- Trophy Room popup.
- Triple Star Trophy unlock logic.

## Hackathon Submission Notes

Recommended category: **Education / Learning Tools**.

See `SUBMISSION.md` for:

- Draft project description.
- Demo video outline under 3 minutes.
- Suggested repository checklist.
- Notes on where Codex and GPT-5.6 accelerated the workflow.

## Easy Ways To Expand

- Add more questions in `src/questions.js`.
- Add a new topic by adding it to `window.MATH_QUESTS` and `TOPIC_ROWS` in `src/questions.js`.
- Change scoring, badge rules, or quiz length mapping in `src/app.js`.
