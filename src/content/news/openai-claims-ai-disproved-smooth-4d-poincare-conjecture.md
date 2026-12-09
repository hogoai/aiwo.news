---
title: "OpenAI says its AI disproved the smooth 4D Poincaré conjecture — mathematicians are still checking"
description: "An unreleased OpenAI model produced six manuscripts claiming infinitely many 'exotic' four-dimensional spheres. A Lean proof covers part of the result; peer review has not started in earnest."
date: 2026-12-09T09:30:00+01:00
kind: news
category: research
region: us
tags: [OpenAI, mathematics, topology, Poincaré conjecture, Lean, AI for science]
sources:
  - https://letsdatascience.com/news/openai-posts-preprint-claiming-disproof-of-smooth-4d-poincar-eb5de7ce
  - https://thenextweb.com/news/openai-smooth-4d-poincare-conjecture-disproof
  - https://aiweekly.co/alerts/openai-model-claims-disproof-of-smooth-4d-poincar-conjecture
  - https://winbuzzer.com/2026/12/07/openais-exotic-4d-sphere-proof-passes-independent-software-checks-xcxwbn/
  - https://magica.com/news/openai-khovanov-exotic-four-spheres-claim
  - https://www.aljazeera.com/news/2026/10/27/ai-makes-discoveries-in-mathematics-computer-science-physics-openai-says
  - https://officechai.com/ai/openai-says-it-has-disproved-the-smooth-4d-poincare-conjecture-the-last-open-piece-of-maths-most-famous-shape-problem/
tools: [chatgpt]
logoDomain: openai.com
image: /images/news/openai-exotic-four-spheres-illustration.jpg
imageAlt: "Illustration: a pale blue wireframe sphere on a dark navy background, wrapped by a glowing coral knot that loops around and through it"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "OpenAI said on 4 December that an unreleased internal model had constructed infinitely many exotic four-dimensional spheres, which would disprove the smooth 4D Poincaré conjecture."
  - "The claim rests on six manuscripts with two independent routes, one via Khovanov homology and one via nonabelian monopoles; the lead paper runs to 177 pages."
  - "A Lean formalisation checks that at least one exotic sphere exists, but it follows a narrower argument and does not cover every result in the papers."
  - "Outside topologists say they have only begun reading; no journal has reviewed the work."
facts:
  - label: "Company"
    value: "OpenAI, San Francisco"
  - label: "Announced"
    value: "4 December 2026"
  - label: "Claim"
    value: "Infinitely many exotic 4-spheres"
  - label: "Manuscripts"
    value: "Six, posted on alphaXiv and GitHub"
  - label: "Formal check"
    value: "Lean proof of existence (partial)"
  - label: "Peer review"
    value: "Not yet"
sponsored: false
---

OpenAI says one of its unreleased AI models has settled one of the best-known open questions in geometry. On 4 December the company posted six manuscripts claiming that the **smooth four-dimensional Poincaré conjecture is false**: there exist, it says, infinitely many "exotic" four-dimensional spheres. If the work holds up, it would close a chapter of topology that has stayed open for decades. But as of this week, the mathematicians best placed to judge it say they have barely started.

The lead paper, titled *Exotic four-spheres detected by Khovanov homology*, opens with a one-line statement that the conjecture is disproved. It sits in OpenAI's public mathematics repository on GitHub and on the preprint site alphaXiv, alongside five companion manuscripts.

## What OpenAI claims

- **The result:** spaces that have the shape of an ordinary four-dimensional sphere in the topological sense, but a different "smooth structure" — meaning they cannot be turned into the standard sphere without introducing kinks.
- **How many:** not one counterexample, but infinitely many.
- **Two routes:** one set of arguments uses Khovanov homology, an invariant from knot theory; the other uses nonabelian monopoles from gauge theory.
- **Length:** the Khovanov paper alone runs to 177 pages.
- **Formal check:** OpenAI also published a proof in Lean, a language that lets software verify each logical step.
- **Who did the work:** an internal, unnamed OpenAI model; OpenAI calls the papers raw research data rather than polished articles.

## Why mathematicians care

The original Poincaré conjecture, about three-dimensional spheres, was solved by Grigori Perelman in the early 2000s. Michael Freedman settled the four-dimensional version in the *topological* sense in 1982. The *smooth* version — whether every smooth space that looks like a four-sphere really is the standard one — remained the last open case.

A disproof would therefore be a landmark for geometric topology, a field where progress usually comes from deep human intuition rather than brute calculation. That is exactly why the claim draws both excitement and caution.

## What has — and has not — been verified

The Lean proof is the strongest piece of evidence so far. Reports describe it as checking that **at least one** exotic four-sphere exists, which alone would be enough to disprove the conjecture. One analysis notes, however, that the Lean code follows a different, narrower argument than the 177-page Khovanov paper and does not formalise its broader geometric results, including the claim of infinitely many spheres.

There is a second gap: a formal proof is only as good as the statement it proves. Experts still need to confirm that the definitions written in Lean match what topologists mean by the smooth four-dimensional Poincaré conjecture. OpenAI's own repository warns that not every result in its collection has been formalised and that unformalised results could contain errors.

Human review has only just begun. "We've just started to look at the details," Paul Wedrich, a mathematician at the University of Hamburg, told *Nature*. Reports say Ciprian Manolescu of Stanford, a specialist in the field, is also examining the work. No journal has peer-reviewed the manuscripts.

## Why it matters for AI

The announcement is the latest in a string of research claims from OpenAI this year, across mathematics, computer science and physics. Each one raises the same question: how should the scientific community check results produced at machine speed, in volumes no single referee can read?

Pairing papers with machine-checkable proofs is one answer, and this case shows both its power and its limits. Lean can confirm that a chain of logic is valid; it cannot by itself confirm that the chain proves the theorem people care about, or that a 177-page human-readable explanation is correct.

For now, the fair summary is this: OpenAI has made a serious, partly formalised claim on a famous problem. Whether it becomes a confirmed theorem depends on the slow work of topologists over the coming weeks and months — and *aiwo.news* will report on what they find.
