# অঙ্কুর (Onkur) — Round 1 Static Frontend Mockup

Team **Gray Metrics** (Team code: **AM26-0675**) · Aethermind 2026 · Category: Agriculture (Agro / Agritech) · UN SDG Target **2.4**

## Submission links

| | Link |
|---|---|
| Live mockup (Vercel) | https://onkur-steel.vercel.app/ |
| Pitch video (YouTube, 3 min) | https://youtu.be/eXa9PBHcTyg |
| Pitch deck / Lean Canvas (PDF, Google Drive) | https://drive.google.com/file/d/1gcLw1YPa5boywLc7Q6ykdMfnxkbHZMpi/view |
| Source code (GitHub) | https://github.com/reza-05/onkur-agroai |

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

## How a farmer uses Onkur

```mermaid
flowchart LR
    A["Farmer opens Onkur<br/>in any phone browser"] --> B{"How do they ask?"}
    B -->|Photo| C["Leaf scan:<br/>lesions boxed, damage %"]
    B -->|Voice in Bangla| D["Voice input:<br/>crop, problem, location"]
    B -->|Typed question| E["AI agro chat"]
    C --> F["Disease name +<br/>approved medicine, dose, price,<br/>pre-harvest interval"]
    D --> F
    E --> F
    F --> G{"Safe to spray now?"}
    G -->|Rain or strong wind coming| H["Wait: spray later"]
    G -->|Dry and calm| I["Spray now"]
    F --> J["Crop Passport:<br/>PDF or WhatsApp to the<br/>agriculture officer"]
    K["At harvest: middleman's offer"] --> L{"Below the fair market price?"}
    L -->|Yes| M["Undercut alert +<br/>best time to sell"]
    L -->|No| N["Sell now"]
```

## Architecture

**Round 1 (this repository):** everything runs in the browser. The screens call `services/api.js`, which returns fixed sample data. Nothing is sent to a server.

```mermaid
flowchart LR
    U["Farmer's phone browser"] --> R["React + Vite app<br/>(screens in src/components)"]
    R --> S["services/api.js<br/>fixed sample data"]
    R --> W["Browser Web Speech API<br/>voice input and read-aloud"]
```

**Planned full system (build phase, Dec 11–20):** the same screens, with `api.js` calling a real backend.

```mermaid
flowchart LR
    U["Farmer's phone browser<br/>React web app"] -->|photo, voice, question, price| API["FastAPI backend"]
    API --> CV["OpenCV lesion pipeline<br/>leaf mask, lesion boxes, damage %"]
    API --> VIS["Vision AI model<br/>names the disease"]
    API --> STT["Speech-to-text<br/>Bangla voice to text"]
    API --> LLM["Language model<br/>advice in plain Bangla"]
    API --> DB[("Verified disease and<br/>medicine database<br/>brand, dose, price, PHI")]
    API --> WX["Weather forecast<br/>safe-to-spray check"]
    API --> MK["Market price benchmarks<br/>fair-price check"]
    VIS --> DB
    API -->|diagnosis, treatment, alerts,<br/>Crop Passport| U
```

## Screenshots

| Home | Leaf scan |
|---|---|
| ![Home](docs/screenshots/1-home.jpg) | ![Leaf scan](docs/screenshots/2-leaf-scan.jpg) |

| AI agro chat | Voice input |
|---|---|
| ![AI agro chat](docs/screenshots/3-ai-chat.jpg) | ![Voice input](docs/screenshots/4-voice-input.jpg) |

| Fair price check | Fertilizer calculator |
|---|---|
| ![Fair price check](docs/screenshots/5-price-check.jpg) | ![Fertilizer calculator](docs/screenshots/6-fertilizer.jpg) |

## Project structure

```
frontend/
  src/components/   screens (leaf scanner, voice, chat, weather, price, passport, ...)
  src/services/     api.js: static sample data, no network calls
  src/data/         Bangladesh crop list
docs/screenshots/   screenshots used in this README
```

## Run locally

```bash
cd frontend
npm install
npm run dev
```

## Team Gray Metrics

All three of us are Computer Science and Engineering (CSE) students at the Islamic University of Technology (IUT).

- Sabrina Maimon Mihiya: Team Lead · Product Architect & Frontend
- Md. Shifat Reza: AI Systems & Full-Stack Engineer
- Sadia Binte Alam: UI/UX & Product Design

## Tools and third-party resources (Rulebook 7.2)

- React, Vite, lucide-react (icons), html2pdf.js (PDF export), Google Fonts.
- The browser's built-in Web Speech API is used for voice input and read-aloud.
- AI assistance: Claude (Anthropic) was used to help write and edit code and documents for this project.
- Pitch video: narration is an AI voice made with ElevenLabs text-to-speech; the video was assembled with Claude's help. The video carries the label "Audio / Video generated with AI tools".

## License

MIT: see [LICENSE](LICENSE).
