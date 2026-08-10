# LIS 221 — Organization of Knowledge Practice

Level: 200

A standalone HTML/CSS/JavaScript practice application based on the uploaded LIS 221 lecture notes.

## Contents

- Section A: 35 CBT multiple-choice questions
- Section B: 12 theory questions
- Immediate feedback for Section A
- Correct answers and explanations
- Section A score and percentage
- Section A answer review
- Model answers and key marking points for Section B
- Responsive layout for desktop and mobile

## Run locally

No installation is required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

## Change or add questions

All question data is in:

`js/questions.js`

Section A uses objects like:

```js
{
  question: "Question text",
  options: ["A", "B", "C", "D"],
  answer: 0,
  explanation: "Why the answer is correct."
}
```

`answer` is zero-based:
- 0 = A
- 1 = B
- 2 = C
- 3 = D

Section B uses:

```js
{
  question: "Theory question",
  answer: "Model answer",
  keyPoints: ["Point 1", "Point 2"]
}
```

## Hosting

Because this is a static website, it can be hosted on services such as GitHub Pages, Netlify, Vercel static hosting, or any ordinary web server that serves HTML files.

## Academic note

The questions were written from the concepts visible in the supplied lecture-note images. They are designed as Level 200 practice questions, not as a prediction of the exact examination questions.
