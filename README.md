# Math Star Quest

A polished static Version 1 math practice website for Year 5-6 students. It has a compact main menu, timed multiple-choice quizzes, integrated topic/catalogue tiles, instant feedback, a pop-up results celebration, a separate high-score board, and a trophy room saved with `localStorage`.

## File Structure

```text
.
|-- index.html          # App shell and screens
|-- README.md           # Setup and notes
`-- src
    |-- app.js          # Quiz flow, timer, scoring, localStorage
    |-- questions.js    # Maintainable Year 5-6 question bank
    `-- styles.css      # Kid-friendly retro visual design
`-- windows
    |-- Launch Math Star Quest.bat
    |-- Create Desktop Shortcut.bat
    |-- Create Desktop Shortcut.ps1
    `-- README-Windows.txt
```

## Run It

Open `index.html` in a browser. No install step, build step, server, or internet connection is required.

Optional local server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Windows Desktop Shortcut

On the Windows machine:

1. Copy this whole project folder to the computer.
2. Open the `windows` folder.
3. Double-click `Create Desktop Shortcut.bat`.
4. Use the new `Math Star Quest` desktop shortcut to open the app.

The shortcut opens `index.html` in the default browser. No install step or internet connection is required.

## Version 1 Features

- Compact main page with the title, Irene welcome, timed quiz buttons, and student name in one top panel.
- Integrated catalogue/topic chooser with Rainbow Mix, Number Power, Shape Lab, and focused topics.
- 20 minute quizzes use 12 questions, 25 minute quizzes use 15 questions, and 30 minute quizzes use 18 questions.
- 306 multiple-choice Year 5-6 maths questions.
- Instant correct/try-again feedback with short explanations.
- Pop-up results window with time spent, stars earned, and quiz topic.
- Separate Star Board page opened from the High Score Board button.
- Trophy Room unlocks a Triple Star Trophy after 3 completed 100% timed quizzes in a row.
- High scores and trophies are stored in the browser using `localStorage`.
- Responsive layout for desktop, tablet, and mobile.

## Easy Ways To Expand

- Add more questions in `src/questions.js`.
- Add a new topic by adding it to `window.MATH_QUESTS` and `TOPIC_ROWS` in `src/questions.js`.
- Change scoring, badge rules, or quiz length in `src/app.js`.
