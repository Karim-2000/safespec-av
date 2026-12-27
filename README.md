# SafeSpec AV

Research-backed visual defect detection in autonomous vehicle software requirement specifications.

**[Launch the interactive demo](https://karim-2000.github.io/safespec-av/)** | **[Read the IEEE Access paper](https://ieeexplore.ieee.org/document/11072138)**

## Overview

SafeSpec AV explores how vision-language models (VLMs) can assist engineers in reviewing visual requirements for safety-critical autonomous vehicle software. It originated as a collaborative research project at the American University of Sharjah (AUS).

## Achievements and recognition

| Achievement | Recognition |
| --- | --- |
| AUS Senior Design Competition | Third place in the Computer Science category |
| Red Bull Basement UAE Finals | National top 7 out of over 700 UAE applications; pitched to investors to explore startup funding |
| IEEE Access | Peer-reviewed publication, July 7, 2025. [Read the paper](https://ieeexplore.ieee.org/document/11072138) |
| AURAK Excellence Awards | Shortlisted nationally to present at the American University of Ras Al Khaimah |
| Startup DOJO+ | Shortlisted for the startup development program |
| AUS Undergraduate Research Award | Honorable mention |
| 13th Undergraduate Research & Innovation Competition (URIC) | Accepted as a finalist to present |
| 17th Student Research Conference on Applied Computing (SRC 2026) | Invited to participate under the theme Human-AI Collaboration Toward a Sustainable Future |
| IEEE International System-on-Chip Conference | Shortlisted and selected as a finalist to present research to an international academic and industry audience |
| James Dyson Award (2026) | Finalist in the international design award celebrating and empowering the next generation of design engineers. [View published SafeSpec AI entry](https://www.jamesdysonaward.org/2026/project/safespec-ai) |

The publication is documented in IEEE Access; other recognitions are reported by the project team.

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

## Research Posters

### AUS Senior Design Competition Poster

Research methodology, experimental results and project impact.

[![Full AUS Senior Design Competition research poster](competition-poster-preview.webp)](Competition%20Poster.pdf)

[Open original PDF](Competition%20Poster.pdf)

### AURAK Excellence Awards 2026 Poster

Experimental validation, prototype demonstration and commercial potential.

[![Full AURAK Excellence Awards 2026 research poster](aurak-poster-preview.webp)](AURAK%20Poster.pdf)

[Open original PDF](AURAK%20Poster.pdf)

## Ceremony Group Photo

![Ceremony group photo at the AUS Engineering Senior Design Projects Competition](ceremony-group-photo.webp)

## Licensing and status

Research prototype for demonstration and educational purposes. The IEEE Access article is published under CC BY 4.0; this does not automatically license the application source or third-party imagery. No application source license has been specified.
