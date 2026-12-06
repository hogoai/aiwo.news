---
title: "Researchers find a hidden circuit lower bound in OpenAI's AI-written matrix multiplication paper"
description: "Tel Aviv computer scientist Or Zamir spotted that a theorem in OpenAI's '9/4' preprint implies a superlinear Boolean circuit lower bound, a result OpenAI never announced."
date: 2026-12-05T11:00:00+01:00
category: research
region: us
tags: [OpenAI, mathematics, AI for science, matrix multiplication, complexity theory, research]
sources:
  - https://pasqualepillitteri.it/en/news/39219/openai-matrix-preprint-hidden-circuit-lower-bound
  - https://aiweekly.co/ai-news-today/edition/2026-12-05
  - https://thenewstack.io/?p=22844666
  - https://letsdatascience.com/blog/openai-matrix-multiplication-speed-limit-9-4-unchecked
  - https://fourweekmba.com/ai-openai-paper-claims-matrix-multiplications-limit-is-9-4/
  - https://officechai.com/ai/openai-says-it-has-pinned-down-the-exact-speed-limit-for-matrix-multiplication-9-4/
  - https://winbuzzer.com/2026/11/27/openai-claims-a-floor-on-how-arithmetic-work-grows-when-multiplying-square-matrices-xcxwbn/
tools: [chatgpt]
image: /images/news/boolean-circuit-lower-bound-illustration.jpg
imageAlt: "Illustration: a network of logic gates feeding into one highlighted output gate above a dashed yellow floor line"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "OpenAI's 24 November preprint, credited to an unreleased internal model, claims the matrix multiplication exponent is exactly 9/4."
  - "Or Zamir of Tel Aviv University noticed that one of its theorems also implies a superlinear lower bound for general Boolean circuits deciding element distinctness."
  - "New Scientist reported the finding on 4 December; MIT's Ryan Williams is among researchers who have examined it."
  - "Neither the paper's main lower bound nor the hidden corollary has been peer reviewed or fully verified by outside experts."
facts:
  - label: "Paper"
    value: "\"The matrix multiplication exponent is nine fourths\""
  - label: "Published"
    value: "24 November 2026 (OpenAI GitHub)"
  - label: "Length"
    value: "111 pages"
  - label: "Main claim"
    value: "Exponent ω = 9/4 over every field"
  - label: "Hidden result"
    value: "n·log^c n Boolean circuit lower bound for element distinctness"
  - label: "Spotted by"
    value: "Or Zamir (Tel Aviv University)"
sponsored: false
---

OpenAI's latest mathematics paper may contain a bigger result than the one it advertised. On 24 November the company posted a 111-page preprint, "The matrix multiplication exponent is nine fourths", to its public math repository on GitHub, crediting an unreleased internal AI model with the work. Within hours, a computer scientist noticed that one of its intermediate theorems also proves something researchers have wanted for decades: a superlinear lower bound for general Boolean circuits. New Scientist reported the finding on 4 December.

## What OpenAI claimed

Matrix multiplication is the basic operation behind modern AI. Multiplying two n×n matrices the schoolbook way takes about n³ multiplications; since Volker Strassen's 1969 algorithm, mathematicians have found ever-faster methods. The "exponent" ω measures the best possible growth rate. Many researchers hoped it might be 2.

In October, OpenAI said its internal model had found a method with exponent 9/4, or 2.25. The November preprint goes further. It claims a matching **lower bound**, proving that no algorithm in the relevant model can do better, so ω would be exactly 9/4 over every field. The authors put the minimum at ⌈n^2.25/2⌉ non-scalar multiplications or divisions in a formal arithmetic circuit. "NOTHING was known for lower bounds!" OpenAI researcher Sébastien Bubeck wrote on X.

## What Zamir found

The paper reaches its lower bound by studying a different problem: deciding whether the entries in several lists are all distinct. On the evening of 25 November, Or Zamir, a computer science professor at Tel Aviv University, posted on X that the paper's Theorem 2.2 easily yields an unconditional lower bound of n·log^c n gates for this "element distinctness" problem in **general Boolean circuits**, the simplest model of computation, built from AND, OR and similar logic gates.

That matters because proving superlinear lower bounds for explicit problems in general Boolean circuits has been one of the hardest open challenges in complexity theory. None of OpenAI's related manuscripts stated the consequence. Zamir said the corollary is probably worth more than the paper's entire list of theorems, and that it was strange that both humans and the model missed it. A researcher named Weis posted detailed notes on the proof on GitHub the same day, and MIT's Ryan Williams is among the computer scientists who have looked at the argument.

Zamir told New Scientist that the bigger problem was not among the tasks the AI had been given: the model answers the questions it receives, but does not go looking for other questions.

## How solid is it?

Caution is needed. The preprint has not been peer reviewed. Four independent papers have reconstructed OpenAI's October upper bound, but no outside expert has yet verified the new lower bound in full, and the computer-checked Lean proof covers only circuits without division. If the lower bound has a gap, the Boolean corollary may be affected too. The paper lists its author simply as "OpenAI".

## Why it matters

If the results hold, this would be one of the clearest cases yet of AI producing new, deep mathematics, and a strange one, because the most important consequence was found by a human reading the AI's work. It suggests a division of labour that many mathematicians expect: models generating long technical proofs, and people recognising what those proofs mean.

It also raises a practical question for the field. Verifying 111 pages of AI-generated mathematics takes experts weeks or months, and the volume of such papers is growing. Formal proof checkers like Lean may become essential, not optional.

## What to watch

- **Verification:** whether independent experts confirm the lower bound and the Boolean corollary.
- **Formal proofs:** extension of the Lean check to circuits with division.
- **OpenAI's response:** whether it publishes a revised version stating the circuit result.
- **Follow-up work:** whether complexity theorists push the technique to other problems.
