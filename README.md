# SafeSpec AV

Research-backed visual defect detection in autonomous vehicle software requirement specifications.

**[Launch the interactive demo](https://karim-2000.github.io/safespec-av/)** | **[Read the IEEE Access paper](https://ieeexplore.ieee.org/document/11072138)**

## Overview

SafeSpec AV explores how vision-language models (VLMs) can assist engineers in reviewing visual requirements for safety-critical autonomous vehicle software. It originated as a collaborative research project at the American University of Sharjah (AUS).

## Achievements and recognition

| Achievement | Recognition |
| --- | --- |
| IEEE Access publication (2025) | Peer-reviewed research, published July 7, 2025. [Read the paper](https://ieeexplore.ieee.org/document/11072138) |
| AUS Engineering Senior Design Competition | Top 3 project |
| AUS Undergraduate Research Grant (URG) | Research grant recipient |
| Red Bull Basement UAE | National finalist, among the top 8 projects |
| Undergraduate Research and Innovation Competition (URIC 2026) | Finalist |

The publication is documented in IEEE Access; competition placements and grant recognition are reported by the project team.

## Research methodology

The published study evaluated GPT-4, Gemini and ClaudeAI on 200 human-annotated traffic scenario images using soft (few-shot) prompting and chain-of-thought (CoT) prompting. Evaluation used precision, recall, F1-score and human-rated explanation correctness.

### Defects evaluated

- Symbolic ambiguity
- Background/familiarity ambiguity
- Focus ambiguity
- Scope ambiguity
- Local inconsistency
- Spatial incompleteness

### Published findings

GPT-4 achieved the strongest overall performance in the published evaluation, including an F1-score of 0.63 for spatial incompleteness. CoT improved detection across defect types for Gemini and ClaudeAI and improved explanation quality across all three models. The study concluded that none of the models could fully automate requirements validation, particularly given limitations in domain-specific knowledge.

## Interactive demo

- Six preloaded visual scenarios
- Model selection and structured defect analysis
- Severity scores, confidence values and recommendations
- Printable specification sheets

**Demo limitation:** Results are scripted, not live model inference or independently validated confidence estimates. This is a research demonstration, not a certified safety-validation tool.

## Publication

**Few-Shot Evaluation of Vision Language Models for Detecting Visual Defects in Autonomous Vehicle Software Requirement Specifications**

Nabil Bukhary, Maaz Ahmad, Karim Rashad, Samarth Rai, Salsabeel Shapsough, Yara Kaddoura, Dana Dghaym and Imran Zualkernan.

IEEE Access, volume 13, 2025. Published July 7, 2025.

DOI: [10.1109/ACCESS.2025.3586554](https://doi.org/10.1109/ACCESS.2025.3586554)

## Senior design team

- Karim Rashad
- Nabil Bukhary
- Maaz Ahmad

Advisors: Dr. Dana Dghaym and Dr. Imran Zualkernan (as credited in the 2026 competition poster).

## Getting started

Open the public demo or download `index.html` and open it in a modern browser. The standalone build requires no API keys, database or local server. The root `index.html` is the GitHub Pages deployment build.

## Licensing and status

Research prototype for demonstration and educational purposes. The IEEE Access article is published under CC BY 4.0; this does not automatically license the application source or third-party imagery. No application source license has been specified.
