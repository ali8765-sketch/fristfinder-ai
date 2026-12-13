# FristFinder

FristFinder is an offline helper for international students. You paste a German university letter, and it highlights dates and suggests what each one means (deadline, appointment, issue date, action, other). It can miss dates or assign the wrong role. Uncertain cases go to Review, and only deadlines you confirm by hand can be exported.

## Try it

[Open the live demo](https://ali8765-sketch.github.io/fristfinder-ai/) and select the payment deadline in the Enrollment example to highlight its source.

Keep `index.html` and `engine.js` together and open `index.html` in current Chrome. No server, install or dependencies are needed. The app analyzes text locally without sending or saving the letter.

The Enrollment sample shows three dates (issued 03 Dec 2026, fee due 15 Jan 2027, appointment 22 Jan, plus "within two weeks of receipt" flagged). The other samples cover payments and ambiguous wording. Clicking a result selects its exact source in the editor. Tick the confirmation box on a deadline to export one all-day .ics file with a generic title, no letter text and no alarm.

## How it works

- Rules find explicit dot dates, ISO dates and German month dates, years 2000 to 2100.
- A multinomial Naive Bayes model (word and bigram features, short prefix and suffix features, Laplace smoothing) is trained locally on 125 synthetic German sentences.
- The score is adjusted by the proportion of known words. The 0.68 cutoff is uncalibrated.
- Rule and model must agree and pass guards. The app can flag uncertain, mixed or relative wording for review. Some sentences may be missed.
- Labels and hints are in English and use fixed templates.

## Reproduce (Node 20)

- `node checks.cjs` — 14 regression examples, offsets and empty input.
- `node evaluate.cjs` — development set.
- `node holdout.cjs` — 25 separate cases.

## Measured results

The **25-case synthetic holdout** was prepared separately from the training data. We first evaluated it after model development and repeated the test after two fixes. Of 15 explicit dates, 11 returned the right date and role, while 4 went to review. The missed cases include a passport upload deadline. All 5 ambiguous cases went to review. One of 5 unrelated sentences triggered an unnecessary review.

On 55 balanced synthetic development examples the classifier achieved 83.6% accuracy versus 74.5% for simple keyword rules. Macro F1 rose from 74.8% to 81.6%. The rules alone scored better on deadline F1 (90.9% versus 84.6%). These are sentence classification scores before the app checks dates.

The final app returned 19 exact date and role pairs on the 24 dated development cases and declined 5. It returned no concrete dates on 14 extra cases designed to require caution. These examples informed development. They cannot establish accuracy on real letters.

## Limitations

Paste at most 20,000 characters. The tool treats new lines as sentence boundaries, so remove line wraps in the middle of sentences. Check any times and conditions separately. No real-world letters were used. There was no human user study. Data is synthetic and small. Treat every result as a suggestion and check the original letter.

## Project details

Ali Alipour · Student project

See [Research and design decisions](RESEARCH.md) for the papers, related tools and evaluation approach.
