# Engineering Career Path Quiz

[Take the quiz on GitHub Pages](https://gregorojstersek.github.io/engineering-career-path-quiz/) · [Alternate link](https://engineering-career-path-quiz.navyshrew65536.chatgpt.site/)

Which engineering work do you enjoy most? Check the statements that ring true for you, then compare your scores for three career paths.

| Path | Examples of the work |
| --- | --- |
| Individual Contributor (IC) | Solve technical problems hands-on and mentor other engineers. |
| Management (M) | Help teams reach decisions, set expectations, and improve how they work together. |
| Architect (A) | Design systems and guide technical decisions across teams. |

Each of the 21 statements adds one point to a single path. Each path has seven possible points. The results highlight every path tied for the highest score. You can review which statements contributed to each score, edit your choices, or retake the quiz.

Answers stay in your browser. The quiz does not send responses to a server.

## Run locally

Open [docs/index.html](docs/index.html) in a browser with JavaScript enabled. The file contains all the HTML, CSS, JavaScript, and artwork, so it works offline without a build step.

## Publish updates

GitHub Pages publishes the `docs/` folder from `main`. To update the quiz, edit `docs/index.html`, run the scoring test, and push the changes to `main`.

## Test the scoring

From the repository root, run the following command with Node.js installed.

```sh
node score.test.mjs
```

The test checks the category assigned to each statement and verifies the totals and winning paths for all 2,097,152 possible combinations, including ties and an empty selection.
