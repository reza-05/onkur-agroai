# অঙ্কুর (Onkur) — Round 1 Static Frontend Mockup

Team **Gray Metrics** · Aethermind 2026 · Category: Agriculture (Agro / Agritech) · UN SDG Target **2.4**

Onkur is an AI field assistant for smallholder farmers in Bangladesh. It is a web app: no download, no login, in Bangla and English, and completely free for every farmer.

This repository contains **only the static frontend mockup** for the Round 1 preliminary submission, as the Aethermind 2026 rulebook requires. It has **no backend, database, API integration or AI/ML code**. Every result on screen comes from fixed sample data in `frontend/src/services/api.js`, so judges can walk through the full user flow:

1. **Leaf scan**: upload a crop photo and see a sample diagnosis with damage %, severity, disease name, organic and chemical treatment, and the pre-harvest interval.
2. **Voice advisory**: speak or type a problem in Bengali and see the extracted crop and symptom details.
3. **AI agro chat**: ask a farming question and get a sample answer.
4. **Weather spray advisory**: see whether it is safe to spray before rain.
5. **Fair price check**: compare a middleman's offer with the market benchmark.
6. **Fertilizer calculator**: get a sample fertilizer plan for a crop.
7. **Crop Passport**: a printable, shareable summary of the diagnosis.

The real services (image analysis, speech-to-text, weather and market data, AI advice) will be built during the Dec 11–20 build phase.

## Project structure

```
frontend/
  src/components/   screens (leaf scanner, voice, chat, weather, price, passport, ...)
  src/services/     api.js: static sample data, no network calls
  src/data/         Bangladesh crop list
```

## Run locally

```bash
cd frontend
npm install
npm run dev
```

## Team Gray Metrics

- Sabrina Maimon Mihiya: Team Lead · Product Architect & Frontend
- Md. Shifat Reza: AI Systems & Full-Stack Engineer
- Sadia Binte Alam: UI/UX & Product Design

## Tools and third-party resources (Rulebook 7.2)

- React, Vite, lucide-react (icons), html2pdf.js (PDF export), Google Fonts.
- The browser's built-in Web Speech API is used for voice input and read-aloud.
- AI assistance: Claude (Anthropic) was used to help write and edit code and documents for this project.
- Pitch video: narration is an AI voice made with ElevenLabs text-to-speech; the video was assembled with Claude's help. The video carries the label "Audio / Video generated with AI tools".
