# FristFinder · Design decisions

## Problem and candidates
An international student reading a German letter may mistake the date it was sent for a deadline. We compared three directions against the five judging criteria on the [judging rubric](https://ml-build-challenge-4.devpost.com/rules). Those criteria are Technical Implementation (30%), Creativity and Innovation (20%), Real-World Impact (20%), Project Design and UX (15%), and Presentation and Documentation (15%). This comparison is qualitative, and we assign no scores.

| Direction | Technical depth | Impact | Main weakness |
|---|---|---|---|
| FristFinder, which extracts explicit deadlines from letter text | Date parsing plus a classifier plus abstention | Targets missed deadlines directly | Needs careful evaluation |
| Arrival checklist topic classifier | A single text classifier | Useful but indirect | Little technical variety |
| Glossary | Mostly curated content | Helpful but static | Weakest technical component |

We chose FristFinder because a judge can check a deadline against one sentence, try a change to that sentence and immediately see its effect on the calendar export.

## Related tools
[BriefBlick](https://www.briefblick.de/) and [Letter Explained (briefverstanden.app)](https://briefverstanden.app/en/) both explain German letters and highlight deadlines. Letter Explained also offers reminders. Deadline extraction by itself is an existing feature.

Our project is a small, auditable, text-only pipeline that runs locally. We do not claim it is more accurate than either product, because we have not compared them.

## Methods
- **Multinomial Naive Bayes.** It is a standard, fast text classifier with transparent word-level evidence, following [McCallum and Nigam](https://cdn.aaai.org/Workshops/1998/WS-98-05/WS98-05-007.pdf). We cite the [scikit-learn](https://github.com/scikit-learn/scikit-learn) implementation as a reference.
- **Explicit date parsing.** Rules extract dates that are written out in the text. This is predictable and explainable, and it avoids guessing. [HeidelTime](https://github.com/HeidelTime/heideltime) is a reference for temporal tagging only. We do not reuse its code.
- **Abstention.** When model support is weak or wording is ambiguous, the tool can flag the sentence for review instead of assigning a date. This is inspired by [Geifman and El-Yaniv](https://arxiv.org/abs/1705.08500). We claim no risk guarantee.
- **Evaluation.** [Evaluation](evaluate.cjs) measures accuracy and coverage together on synthetic sentences written separately from training. The examples are public and can be inspected.

## Selective classification in NLP
[The authors of The Art of Abstention, ACL 2021](https://aclanthology.org/2021.acl-long.84/) study selective prediction for NLP. They compare models and confidence estimators, and they note that classifiers may abstain on low-confidence examples. This supports our choice to measure coverage alongside accuracy. [An ACL 2023 survey](https://aclanthology.org/2023.acl-long.437/) compares selective prediction methods in NLP. Our threshold is a prototype setting, not a calibrated probability.

## Why no OCR or external API
- The app processes pasted letter text locally. Use redacted or fictional input on a shared device.
- Every finding links to an exact span of source text.
- The scope is realistic for a student team.
- The tradeoff is that the tool accepts pasted text only and does not read photos.
