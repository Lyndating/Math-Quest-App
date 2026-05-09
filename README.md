# Math Star Quest

A polished static Version 1 math practice website for Year 5-6 students. It has a main menu, timed multiple-choice quiz, instant feedback, results screen, badges, animations, and a local high-score board saved with `localStorage`.

## File Structure

```text
.
├── index.html          # App shell and screens
├── README.md           # Setup and notes
└── src
    ├── app.js          # Quiz flow, timer, scoring, localStorage
    ├── questions.js    # Maintainable Year 5-6 question bank
    └── styles.css      # Kid-friendly retro visual design
```

## Run It

Open `index.html` in a browser. No install step, build step, server, or internet connection is required.

Optional local server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Version 1 Features

- Main menu with student name, quiz length, and practice pack choices.
- 20, 25, and 30 minute timed quiz options.
- Multiple-choice Year 5-6 maths questions.
- Instant correct/try-again feedback with short explanations.
- Results screen with score, accuracy, time left, and earned badges.
- High-score board stored in the browser using `localStorage`.
- Responsive layout for desktop, tablet, and mobile.

## Easy Ways To Expand

- Add more questions in `src/questions.js`.
- Add a new practice pack by adding a pack id to questions, then adding a new pack button in `index.html`.
- Change scoring, badge rules, or quiz length in `src/app.js`.
