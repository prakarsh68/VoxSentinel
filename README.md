<div align="center">

<img src="frontend/public/shield.svg" width="100" height="100" alt="VoiceShield Logo" />

<h1>🛡️ VoiceShield</h1>

<p><strong>Real-Time Audio Forensics for Synthetic Voice Detection</strong></p>

<p>UCO Bank x IIT KGP Hackathon 2026 &nbsp;·&nbsp; Banking voice-fraud defense &nbsp;·&nbsp; AI deepfake detection</p>

<br/>

<img alt="Python" src="https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white" />
<img alt="FastAPI" src="https://img.shields.io/badge/FastAPI-0.115-009688?style=for-the-badge&logo=fastapi&logoColor=white" />
<img alt="React" src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=111" />
<img alt="Vite" src="https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
<img alt="PyTorch" src="https://img.shields.io/badge/PyTorch-2.4-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white" />
<img alt="Docker" src="https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white" />

<br/><br/>

<img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&logo=opensourceinitiative&logoColor=white" />
<img alt="Hackathon" src="https://img.shields.io/badge/UCO%20Bank%20%C3%97%20IIT%20KGP-Hackathon%202026-orange?style=flat-square" />
<img alt="Status" src="https://img.shields.io/badge/Status-Prototype-blueviolet?style=flat-square" />
<img alt="Platform" src="https://img.shields.io/badge/Platform-WebSocket%20%7C%20WebRTC-0079d3?style=flat-square" />
<img alt="ML" src="https://img.shields.io/badge/ML-PyTorch%20%7C%20HuggingFace-FF6F00?style=flat-square&logo=huggingface&logoColor=white" />

</div>

---

## 📚 Table of Contents

<details>
<summary>Expand contents</summary>

- [Executive Summary](#executive-summary)
- [Hackathon Context](#hackathon-context)
- [Problem Statement](#problem-statement)
- [What VoiceShield Does](#what-voiceshield-does)
- [Feature Matrix](#feature-matrix)
- [Product Experience](#product-experience)
- [System Architecture](#system-architecture)
- [Runtime Data Flow](#runtime-data-flow)
- [Decision Logic](#decision-logic)
- [AI and Forensic Tracks](#ai-and-forensic-tracks)
- [Explainability](#explainability)
- [Live Transcription](#live-transcription)
- [API Surface](#api-surface)
- [Repository Structure](#repository-structure)
- [Backend Deep Dive](#backend-deep-dive)
- [Frontend Deep Dive](#frontend-deep-dive)
- [Security Model](#security-model)
- [Threat Model Summary](#threat-model-summary)
- [Installation](#installation)
- [Makefile Commands](#makefile-commands)
- [Environment Variables](#environment-variables)
- [Demo Flow](#demo-flow)
- [Testing](#testing)
- [Sample Data](#sample-data)
- [Reporting](#reporting)
- [Deployment Notes](#deployment-notes)
- [Operational Guardrails](#operational-guardrails)
- [Known Limitations](#known-limitations)
- [Future Roadmap](#future-roadmap)
- [Business Impact for UCO Bank](#business-impact-for-uco-bank)
- [Quick Verification Checklist](#quick-verification-checklist)
- [License and Disclaimer](#license-and-disclaimer)

</details>

---

## 📋 Executive Summary

**VoiceShield** is a real-time **Audio Forensics Module** designed for banking call centers, IVR workflows, fraud desks, and branch verification teams. It detects **AI-cloned or synthetic voices** during live calls by inspecting acoustic micro-artifacts that humans cannot reliably hear: pitch over-smoothing, missing shimmer, vocoder fingerprints, phase incoherence, high-frequency roll-off, suspicious voiced ratios, and spectrogram anomalies.

The system streams audio from the browser to a FastAPI backend, analyzes it through a modular multi-track ML and forensic pipeline, fuses the evidence into a calibrated synthetic-voice probability, and gives a bank operator an actionable recommendation in real time.

> [!IMPORTANT]
> **Core value proposition:** VoiceShield flags synthetic-voice fraud within the first **10 seconds** of a call and produces explainable forensic evidence for audit, escalation, and compliance review.

---

## 🏆 Hackathon Context

| Field | Value |
|---|---|
| Event | **UCO Bank x IIT KGP Hackathon 2026** |
| Domain | Banking fraud prevention, voice security, AI forensics |
| Project | **VoiceShield** |
| Version | `0.1.0` |
| Primary user | Call-center agent, branch verification officer, fraud analyst |
| Threat | AI voice cloning, synthetic speech, replay/splice attacks, social engineering |
| Response SLA | **High Risk within first 10 seconds** for suspicious synthetic calls |

---

## 🎯 Problem Statement

Banks increasingly rely on phone-based customer service, voice verification, IVR flows, and remote authorization. Generative AI makes this channel vulnerable because attackers can clone a customer's voice from short public audio clips and use it to impersonate them.

VoiceShield addresses three critical failures in current defenses:

1. **Voice biometrics can be bypassed** by high-quality TTS, neural codec speech, and clone models.
2. **Human agents cannot hear micro-artifacts** such as missing jitter, vocoder over-smoothing, and phase anomalies.
3. **Metadata-only controls are spoofable**, including caller ID, phone number, device origin, and social context.

VoiceShield shifts the defense from "trust what the caller sounds like" to **measure the acoustic truth of the signal**.

---

## ⚡ What VoiceShield Does

VoiceShield gives banking teams a live security layer that can:

- Stream live microphone or uploaded audio into the same detection pipeline.
- Analyze every call in **3-second windows** with **1-second stride**.
- Emit **250 ms audio meter telemetry** for smooth real-time UI updates.
- Run multiple detection tracks: physics-based forensics, SSL-AASIST, Whisper encoder head, and AST deepfake detection.
- Fuse model scores into a single **P(synthetic)** risk score.
- Smooth risk through **EMA aggregation** to reduce noisy flicker.
- Trigger High Risk when the model is confident or when repeated medium-risk windows persist.
- Generate natural-language forensic reasons.
- Render spectrogram, waveform, and forensic saliency visuals.
- Provide real-time speech transcription through Whisper ASR.
- Recommend banker actions through Agent Assist.
- Export PDF and JSON forensic dossiers.
- Evaluate datasets for benchmarking and accuracy tracking.

---

## 📊 Feature Matrix

| Capability | Status | Implementation |
|---|---:|---|
| Live browser microphone streaming | Implemented | `frontend/src/lib/audio.ts`, `/ws/stream` |
| Reference sample attack lab | Implemented | `samples/*.wav`, `/samples`, ControlBar buttons |
| Uploaded file streaming | Implemented | `streamUploadedFile()` with synchronized playback |
| One-shot upload analysis | Implemented | REST `/upload` |
| Dataset batch evaluation | Implemented | REST `/datasets/evaluate` |
| 250 ms live meter telemetry | Implemented | WS `meter` frames |
| 3s detection windows / 1s stride | Implemented | `AudioCfg` in `backend/app/config.py` |
| Multi-track fusion | Implemented | `backend/app/inference.py`, `forensics/fusion.py` |
| Forensic DSP feature extraction | Implemented | `backend/app/forensics/features.py` |
| AST deepfake detector track | Implemented with fallback | `backend/app/models/ast_deepfake.py` |
| SSL-AASIST-style track | Implemented with fallback | `backend/app/models/ssl_aasist.py` |
| Whisper forensic head | Implemented with fallback | `backend/app/models/whisper_head.py` |
| Whisper live transcription | Implemented | `backend/app/transcription.py` |
| Hallucination cleanup for ASR | Implemented | `_clean_text()` |
| EMA decision logic | Implemented | `backend/app/streaming.py` |
| Spectrogram and Grad-CAM visuals | Implemented | `backend/app/explain/spectrogram.py` |
| Agent-assist guidance | Implemented | `frontend/src/components/AgentAssist.tsx` |
| PDF forensic report | Implemented | `backend/app/reports.py` |
| JSON forensic dossier export | Implemented | `frontend/src/components/SessionReport.tsx` |
| Dockerized backend/frontend | Implemented | `docker-compose.yml`, `docker/` |
| Test suite | Implemented | `backend/tests/` |
| Benchmark script | Implemented | `backend/scripts/bench.py` |

---

## 🖥️ Product Experience

VoiceShield is built as an operator console, not a toy classifier. The dashboard is designed for banking users who need fast scanability, confidence, and auditability.

### Main Screens

- **Overview:** Full-screen product landing and live preview.
- **Live Console:** Real-time risk, spectrogram, fusion pipeline, telemetry, transcript, timeline, and agent guidance.
- **Sessions:** Recent persisted session audit rows.
- **Analytics:** Aggregate operational metrics from `/stats`.
- **Dataset Eval:** Batch evaluation of real or synthetic WAV datasets.
- **Settings:** Threshold display tuning, telemetry polling interval, density controls, visualization toggles, and backend diagnostics.

### Live Console Panels

- **KPI Strip:** Calls, threats, model status, runtime configuration.
- **Verdict Card:** Current risk decision and EMA score.
- **Pipeline View:** Audio -> forensic -> neural tracks -> fusion -> EMA.
- **Spectrogram View:** Current audio evidence and saliency overlays.
- **Live Analysis Panel:** Model tracks and score evolution.
- **Biometrics Panel:** Feature-level forensic indicators.
- **Timeline:** Window-by-window risk progression.
- **Threat Fingerprint:** Heuristic synthesis-family classification.
- **Evidence Panel:** Top forensic reasons.
- **Activity Feed:** Risk changes and operator actions.
- **Agent Assist:** Step-up authentication and escalation recommendations.
- **Telemetry Console:** Meter, level, peak, window progress, and low-level live traces.
- **Audio Transcript Panel:** Playback controls, volume, speed, transcript segments, and meter cards.

### UI Motion and Interaction Design

The frontend uses real-time state changes as meaningful motion instead of decorative animation:

- **Risk gauge transitions** show synthetic probability rising or stabilizing.
- **Live spectrogram refreshes** show new evidence each inference window.
- **Timeline growth** reveals call evolution window-by-window.
- **Telemetry meter ticks every 250 ms** for responsive audio presence feedback.
- **Playback-synchronized streaming** prevents audio from running ahead of analysis.
- **Progress indicators** show next-window readiness.
- **Agent Assist cards change tone** from normal monitoring to step-up authentication to high-risk escalation.

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    A[Browser Mic / Uploaded WAV / Demo Sample] --> B[Frontend Audio Client]
    B -->|16 kHz Int16 PCM| C[WebSocket /ws/stream]
    C --> D[FastAPI Gateway]
    D --> E[10s In-Memory Ring Buffer]
    E --> F[3s Window / 1s Stride]
    F --> G1[Forensic DSP Track]
    F --> G2[SSL-AASIST Track]
    F --> G3[Whisper Encoder Track]
    F --> G4[AST Deepfake Track]
    G1 --> H[Weighted Logistic Fusion]
    G2 --> H
    G3 --> H
    G4 --> H
    H --> I[EMA Decision Engine]
    I --> J[Risk + Reasons + Stability + Fingerprint]
    F --> K[Whisper ASR Transcript]
    J --> L[React Dashboard]
    K --> L
    L --> M[PDF / JSON Forensic Dossier]
    D --> N[JSONL Audit Log]
```

---

## 🔄 Runtime Data Flow

1. User clicks **Live Mic**, **Analyze File**, or a **Reference Sample**.
2. Frontend opens `ws://host/ws/stream`.
3. Backend warms models and transcriber before sending an `info` frame.
4. Frontend starts playback or microphone capture only after backend readiness.
5. Browser streams chunks as **Int16 PCM**.
6. Backend writes chunks into a **10-second ring buffer**.
7. Backend emits `meter` frames every **250 ms**.
8. Backend emits `window` frames every **1 second** once enough samples exist.
9. Each window runs through model tracks and forensic DSP features.
10. Scores are fused into **P(synthetic)**.
11. EMA decision logic updates session risk.
12. Whisper ASR emits `transcript` frames roughly every **2 seconds** when speech is present.
13. Frontend renders live visuals, risk, transcript, reasons, and agent guidance.
14. On stream completion, backend emits `complete` and writes an audit row.
15. User can export PDF or JSON dossier.

---

## 🧠 Decision Logic

VoiceShield uses a two-layer decision policy.

### Per-Window Fusion

Each 3-second segment receives individual track scores:

- `neural_a`: SSL-AASIST-style score.
- `neural_b`: Whisper encoder forensic head score.
- `neural_c`: AST deepfake detector score.
- `forensic`: physics-based forensic probability.
- `fused`: weighted logistic fusion probability.

### Session-Level EMA

The backend smooths fused probabilities with:

```text
EMA_t = alpha * fused_t + (1 - alpha) * EMA_(t-1)
alpha = 0.55
```

### Risk Thresholds

| Level | Rule |
|---|---|
| Low | EMA and fused score below medium threshold |
| Medium | EMA >= `0.65` but not persistent enough for high |
| High | EMA >= `0.85`, fused >= `0.85`, or EMA >= `0.65` for 2 consecutive windows |

This design balances fast detection with stability, avoiding single-frame noise while still catching suspicious calls inside the target response window.

---

## 🔬 AI and Forensic Tracks

### Track A: SSL-AASIST-Style Detector

- File: `backend/app/models/ssl_aasist.py`
- Backbone: `facebook/wav2vec2-base`
- Head: AASIST-inspired graph-attention pooling + MLP.
- Fallback: Mel-CNN if SSL model weights are unavailable.
- Role: Neural corroborator for spoofing artifacts.

### Track B: Whisper Encoder Forensic Head

- File: `backend/app/models/whisper_head.py`
- Backbone: `openai/whisper-tiny` encoder.
- Head: MLP classifier over pooled encoder embeddings.
- Fallback: Log-mel statistics MLP.
- Role: Phonetic and acoustic representation-based spoof scoring.

### Track C: AST Deepfake Detector

- File: `backend/app/models/ast_deepfake.py`
- Candidate checkpoints:
  - `MattyB95/AST-ASVspoof5-Synthetic-Voice-Detection`
  - `WpythonW/ast-fakeaudio-detector`
  - `MattyB95/AST-ASVspoof2019-Synthetic-Voice-Detection`
  - `motheecreator/Deepfake-audio-detection`
- Role: Primary SOTA-style audio classification track when available.
- Design: Lazy loading, telemetry-aware, graceful fallback.

### Track D: Forensic DSP Features

- File: `backend/app/forensics/features.py`
- Features:
  - `pitch_jitter`
  - `pitch_shimmer`
  - `spectral_kurtosis`
  - `spectral_flatness`
  - `phase_coherence`
  - `hf_energy_ratio`
  - `spectral_tilt`
  - `voiced_ratio`
- Role: Always-on, explainable, auditor-friendly signal analysis.

---

## 💡 Explainability

VoiceShield is designed to explain why a call was flagged.

### Human-Readable Reasons

The fusion layer converts feature contributions into reasons such as:

- **Unnaturally smooth pitch contour**
- **Suspiciously stable amplitude**
- **Bandlimited high-frequency content**
- **Flattened spectrum**
- **Inter-band phase incoherence**
- **No micro-pauses or breath events detected**
- **Anomalous long-term spectral tilt**

### Evidence Visuals

Each analyzed window can include:

- **Mel spectrogram**
- **Grad-CAM-style forensic saliency**
- **Waveform preview**

These are sent as base64 PNG payloads to the frontend and embedded into reports.

### Reasoning Chain

Each window includes a grounded reasoning chain with stages:

- Feature extraction
- AST / neural model scoring
- Physics-based forensic probability
- Fusion
- Verdict

Every step is based on numeric evidence from the pipeline, not free-form LLM generation.

---

## 🎙️ Live Transcription

VoiceShield includes live ASR for call context.

- File: `backend/app/transcription.py`
- Model: `openai/whisper-tiny` by default.
- Configurable through `VS_ASR_MODEL`.
- Uses RMS gating to avoid wasting inference on silence.
- Uses bounded generation for fast segments:
  - `max_new_tokens`
  - `num_beams = 1`
  - `do_sample = False`
  - `condition_on_prev_tokens = False`
- Includes hallucination cleanup for repeated characters or meaningless long tokens.
- Emits `transcript` WebSocket frames to the UI.

---

## 🔌 API Surface

### REST Endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/health` | Runtime health, version, active sessions, loaded model catalog |
| GET | `/stats` | Dashboard KPIs and runtime audio/model config |
| GET | `/samples` | List bundled demo WAV samples and metadata |
| GET | `/samples/{name}` | Serve a safe sample file from `samples/` |
| POST | `/upload` | Analyze one uploaded audio file through the pipeline |
| GET | `/sessions` | List recent persisted JSONL audit rows |
| GET | `/sessions/{sid}` | Return active in-memory session state |
| GET | `/sessions/{sid}/report` | Generate and download PDF report |
| POST | `/datasets/evaluate` | Batch-evaluate multiple audio files |

### WebSocket Endpoint

| Path | Direction | Payload |
|---|---|---|
| `/ws/stream` | Client -> Server | Binary Int16 PCM chunks or text commands like `flush` / `stop` |
| `/ws/stream` | Server -> Client | JSON frames: `info`, `status`, `meter`, `window`, `transcript`, `state`, `complete`, `error` |

### WebSocket Message Types

| Type | Meaning |
|---|---|
| `info` | Session ID, sample rate, thresholds, model readiness, ASR readiness |
| `status` | Warming models, warming transcriber, transcribing status |
| `meter` | Live RMS, peak, dB level, samples written, next-window progress |
| `window` | Full inference result for one detection window |
| `transcript` | ASR segment text and timing |
| `state` | High-risk transition state |
| `complete` | Session completion summary |
| `error` | Backend error details |

---

## 📁 Repository Structure

```text
VoiceShield/
├── .gitignore
├── Makefile
├── README.md
├── docker-compose.yml
├── backend/
│   ├── pytest.ini
│   ├── requirements.txt
│   ├── app/
│   │   ├── __init__.py
│   │   ├── config.py
│   │   ├── inference.py
│   │   ├── main.py
│   │   ├── reports.py
│   │   ├── schemas.py
│   │   ├── streaming.py
│   │   ├── transcription.py
│   │   ├── explain/
│   │   │   ├── __init__.py
│   │   │   └── spectrogram.py
│   │   ├── forensics/
│   │   │   ├── __init__.py
│   │   │   ├── features.py
│   │   │   └── fusion.py
│   │   └── models/
│   │       ├── __init__.py
│   │       ├── ast_deepfake.py
│   │       ├── common.py
│   │       ├── ssl_aasist.py
│   │       └── whisper_head.py
│   ├── scripts/
│   │   ├── __init__.py
│   │   ├── bench.py
│   │   ├── download_weights.py
│   │   └── generate_samples.py
│   └── tests/
│       ├── __init__.py
│       ├── test_features.py
│       ├── test_fusion.py
│       ├── test_ring_buffer.py
│       └── test_ws.py
├── docker/
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   └── nginx.conf
├── docs/
│   └── threat-model.md
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── public/
│   │   ├── audioworklet.js
│   │   └── shield.svg
│   └── src/
│       ├── App.tsx
│       ├── index.css
│       ├── main.tsx
│       ├── store.ts
│       ├── components/
│       │   ├── ActivityFeed.tsx
│       │   ├── AgentAssist.tsx
│       │   ├── AnalyticsPage.tsx
│       │   ├── AudioTranscriptPanel.tsx
│       │   ├── BiometricsPanel.tsx
│       │   ├── ControlBar.tsx
│       │   ├── DatasetEvalPage.tsx
│       │   ├── EvidencePanel.tsx
│       │   ├── ForensicMetricsPanel.tsx
│       │   ├── GraphBackground.tsx
│       │   ├── KpiStrip.tsx
│       │   ├── LandingPage.tsx
│       │   ├── LatencyPanel.tsx
│       │   ├── LiveAnalysisPanel.tsx
│       │   ├── PipelineView.tsx
│       │   ├── RiskGauge.tsx
│       │   ├── RobustMetricsRow.tsx
│       │   ├── SessionReport.tsx
│       │   ├── SessionsPage.tsx
│       │   ├── SettingsPage.tsx
│       │   ├── Sparkline.tsx
│       │   ├── SpectrogramView.tsx
│       │   ├── TabNav.tsx
│       │   ├── TelemetryConsole.tsx
│       │   ├── ThreatFingerprint.tsx
│       │   ├── Timeline.tsx
│       │   ├── Toaster.tsx
│       │   ├── Topbar.tsx
│       │   └── VerdictCard.tsx
│       └── lib/
│           └── audio.ts
└── samples/
    ├── deepfake_sample_1.json
    ├── deepfake_sample_1.wav
    ├── deepfake_sample_2.json
    ├── deepfake_sample_2.wav
    ├── real_voice_1.json
    ├── real_voice_1.wav
    ├── real_voice_2.json
    └── real_voice_2.wav
```

Generated folders intentionally ignored by Git:

- `reports/`
- `backend/weights/`
- `backend/.cache/`
- `.mypy_cache/`
- `.pytest_cache/`
- `node_modules/`
- `frontend/dist/`
- virtual environments

---

## ⚙️ Backend Deep Dive

### `config.py`

Central runtime configuration.

| Config | Default |
|---|---:|
| Sample rate | `16000` Hz |
| Window size | `3.0` seconds |
| Stride | `1.0` second |
| Buffer | `10.0` seconds |
| Meter interval | `0.25` seconds |
| FFT size | `1024` |
| Hop length | `256` |
| Mel bins | `80` |
| High threshold | `0.85` |
| Medium threshold | `0.65` |
| Consecutive medium windows | `2` |
| EMA alpha | `0.55` |

### `main.py`

Defines FastAPI application, CORS, REST endpoints, WebSocket streaming, model warmup, upload processing, dataset evaluation, session reporting, and audit log persistence.

### `streaming.py`

Defines:

- `RingBuffer`
- `Session`
- `SessionManager`
- `update_decision()`

This is the heart of live streaming state management.

### `inference.py`

Runs all inference tracks and returns a full `WindowResult` containing:

- scores
- features
- reasons
- stability
- threat fingerprint
- spectrogram
- Grad-CAM image
- waveform
- reasoning chain

### `reports.py`

Generates PDF reports using ReportLab, including:

- final risk
- EMA score
- window table
- first flagged time
- spectrogram evidence
- forensic saliency evidence
- disclaimer

---

## 🎨 Frontend Deep Dive

### `App.tsx`

Top-level application router and layout. Handles tabs:

- `overview`
- `live`
- `sessions`
- `analytics`
- `datasets`
- `settings`

### `store.ts`

Central Zustand store for:

- connection state
- session ID
- risk state
- EMA score
- inference windows
- forensic features
- transcript segments
- playback controls
- audio meter
- stats
- preferences
- toasts
- action logs

### `lib/audio.ts`

Browser audio and WebSocket client.

Key responsibilities:

- WebSocket setup and readiness timeout.
- Microphone capture.
- AudioWorklet downsampling to 16 kHz.
- WAV decoding and resampling.
- Reference sample streaming.
- Uploaded file streaming with playback synchronization.
- Playback controls: play, pause, seek, volume, speed.
- Stats polling.
- Dataset evaluation.

### `ControlBar.tsx`

Main operator input surface:

- Live Mic
- Stop
- Analyze File
- Evaluate Dataset
- Reference Samples
- PDF Report
- Live transcript and audio controls

### `SessionReport.tsx`

Autonomous forensic dossier modal with:

- final verdict
- recommendation
- score distributions
- risk counts
- track coverage
- feature statistics
- stage latency
- top windows
- top reasons
- transcript
- JSON export

---

## 🔒 Security Model

VoiceShield is prototype-ready for hackathon evaluation and designed with a clear path to banking hardening.

### Implemented Controls

- **No raw audio persistence by default:** live call PCM stays in RAM ring buffer.
- **Pydantic schemas:** typed payload validation for API and WebSocket messages.
- **Path traversal guard:** sample serving checks resolved paths stay inside `samples/`.
- **CORS allowlist:** configurable through `VS_CORS_ORIGINS`.
- **Server-side PDF generation:** no client-supplied HTML rendering.
- **Frozen inference:** `torch.inference_mode()` / no runtime training.
- **Graceful model fallback:** no hard crash if optional HuggingFace checkpoints fail.
- **Audit metadata:** session ID, time, final risk, window count, EMA, source.

### Production Banking Additions

For a real deployment, add:

- **mTLS** between frontend gateway and backend.
- **JWT/OAuth2** for REST and WebSocket session authorization.
- **RBAC** for fraud analyst, branch officer, administrator, and auditor roles.
- **Encrypted report storage** using AES-256 or cloud KMS-managed keys.
- **Immutable WORM archive** for high-risk fraud evidence.
- **SIEM integration** for alerts and investigation workflows.
- **Rate limiting** per agent, branch, IP, or call-center tenant.
- **Tenant isolation** for multi-branch / multi-region operations.
- **PII redaction** on transcript and report exports.
- **Retention policies** aligned with bank and regulatory requirements.

---

## 🛡️ Threat Model Summary

See `docs/threat-model.md` for the full STRIDE analysis.

### Covered Attacks

- Off-the-shelf TTS clones.
- Voice conversion tools.
- Neural codec speech.
- Replayed deepfake over phone codec.
- Splice attacks: real prefix followed by fake payload.
- Audio injection through API.
- Adversarial perturbation against a single model track.

### Defensive Strategy

- Heterogeneous ensemble: DSP + SSL + Whisper + AST.
- Sticky EMA decision logic.
- Explainable feature-level evidence.
- Human-in-the-loop escalation.
- Reports for audit and fraud review.

---

## 🚀 Installation

### Prerequisites

- Python **3.11**
- Node.js **20+** recommended
- npm
- Git
- Docker Desktop optional
- Internet access for first-time HuggingFace model download

### Backend Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python -m app.main
```

Backend runs at:

```text
http://localhost:8000
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

### Docker Setup

```bash
docker compose up --build
```

Services:

| Service | URL |
|---|---|
| Frontend | `http://localhost:5173` |
| Backend | `http://localhost:8000` |

---

## 🛠️ Makefile Commands

```bash
make install   # install backend + frontend dependencies
make backend   # run backend on :8000
make frontend  # run frontend on :5173
make up        # docker compose up --build
make down      # docker compose down
make test      # run pytest
make bench     # latency + first-flag benchmark
make weights   # download HF model weights
make demo      # generate bundled demo samples
make clean     # remove local caches/dist artifacts
```

---

## 🌍 Environment Variables

| Variable | Default | Purpose |
|---|---|---|
| `VS_DEVICE` | `auto` | Runtime device preference |
| `VS_USE_NEURAL` | `1` | Enable neural model tracks |
| `VS_ENV` | `PRODUCTION` | Environment label shown in stats |
| `VS_CORS_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` | Allowed frontend origins |
| `VS_TRANSCRIBE` | `1` | Enable Whisper ASR |
| `VS_ASR_MODEL` | `openai/whisper-tiny` | ASR model ID |
| `VS_ASR_MIN_RMS` | `0.003` | Silence gate for ASR |
| `VS_ASR_STRIDE_SECONDS` | `2.0` | Transcript segment cadence |
| `VS_ASR_MAX_NEW_TOKENS` | `48` | ASR output cap |

Docker-specific defaults:

| Variable | Value |
|---|---|
| `VOICESHIELD_DEVICE` | `cpu` |
| `VOICESHIELD_USE_NEURAL` | `true` |

Note: the current Python app reads the `VS_*` variables. Align Docker variable names before production deployment if container overrides are required.

---

## 🎬 Demo Flow

### Two-Minute Pitch Demo

1. Start backend:

   ```bash
   cd backend
   python -m app.main
   ```

2. Start frontend:

   ```bash
   cd frontend
   npm run dev
   ```

3. Open:

   ```text
   http://localhost:5173
   ```

4. Click **Open Live Console**.

5. Click a **real** reference sample:
   - Show low risk.
   - Show stable EMA.
   - Show transcript and live meter.

6. Click a **deepfake** reference sample:
   - Show 250 ms meter ticks.
   - Show window-by-window risk movement.
   - Show top forensic reasons.
   - Show threat fingerprint.
   - Show Agent Assist recommendation.

7. Click **PDF Report**.

8. Let the autonomous report modal appear and click **Export JSON**.

9. Move to **Dataset Eval** and run a quick batch if time permits.

### Best "Aha" Moment

The best moment is the transition from a calm real sample to a suspicious deepfake sample while the UI simultaneously shows:

- risk gauge movement,
- spectrogram evidence,
- Grad-CAM saliency,
- forensic reasons,
- live transcript,
- and banker action guidance.

---

## 🧪 Testing

### Backend Tests

```bash
cd backend
pytest -q
```

Test coverage includes:

- forensic feature extraction,
- fusion behavior,
- ring buffer correctness,
- WebSocket flow.

### Frontend Build

```bash
cd frontend
npm run build
```

### Benchmark

```bash
cd backend
python -m scripts.bench
```

Benchmark target:

- **p95 window latency <= 600 ms**
- **first high-risk flag <= 10 seconds**

---

## 📂 Sample Data

The repository includes four demo samples:

| File | Label | Purpose |
|---|---|---|
| `samples/real_voice_1.wav` | real | Natural-style baseline demo |
| `samples/real_voice_2.wav` | real | Natural-style baseline demo |
| `samples/deepfake_sample_1.wav` | deepfake | Synthetic vocoder-style fingerprint demo |
| `samples/deepfake_sample_2.wav` | deepfake | Synthetic vocoder-style fingerprint demo |

Sample metadata lives in adjacent JSON files.

---

## 📄 Reporting

VoiceShield produces two report types.

### Server PDF Report

Endpoint:

```text
GET /sessions/{sid}/report
```

Includes:

- final risk,
- EMA score,
- window table,
- first flagged time,
- spectrogram evidence,
- forensic saliency evidence,
- advisory disclaimer.

### Frontend JSON Dossier

Exported from `SessionReport.tsx`.

Includes:

- session ID,
- filename,
- duration,
- verdict,
- recommendation,
- threat fingerprint,
- runtime config,
- score distribution,
- model track stats,
- risk counts,
- top windows,
- feature stats,
- stage latency,
- top reasons,
- transcript,
- all window payloads,
- dashboard stats.

---

## 🐳 Deployment Notes

### Docker Compose

`docker-compose.yml` defines:

- `voiceshield-backend`
- `voiceshield-frontend`
- `hf_cache` volume for HuggingFace model cache

### Backend Container

`docker/Dockerfile.backend`:

- Base: `python:3.11-slim`
- Installs system dependencies:
  - `libsndfile1`
  - `ffmpeg`
  - `curl`
  - `ca-certificates`
- Installs Python dependencies.
- Exposes port `8000`.
- Defines a `/health` healthcheck.

### Frontend Container

`docker/Dockerfile.frontend`:

- Build stage: `node:20-alpine`
- Serve stage: `nginx:alpine`
- Serves Vite build output from Nginx.

### Nginx Proxy

`docker/nginx.conf`:

- Serves SPA routes.
- Proxies `/api/*` to backend REST.
- Proxies `/ws/*` to backend WebSocket.
- Keeps WebSocket read timeout at `3600s`.

---

## ⚠️ Operational Guardrails

VoiceShield is an advisory security system.

- Do not use model output as the sole reason to block a customer transaction.
- Pair High Risk with step-up verification.
- Route suspicious cases to fraud desk or branch verification.
- Use reports as audit artifacts, not final legal judgments.
- Preserve customer trust by keeping a human operator in the loop.

---

## 📌 Known Limitations

- No production authentication is currently enforced on API/WebSocket endpoints.
- Report persistence is filesystem-based rather than database-backed.
- Raw audio is not persisted by default, so long-term reanalysis requires a separate consent-aware recording pipeline.
- Speaker enrollment is not implemented; detection is text- and speaker-independent.
- ASR defaults to English transcription.
- CPU-only environments may queue windows under heavy concurrent traffic.
- Neural model availability depends on HuggingFace download/cache state.
- Demo sample labels are synthetic/natural-style for hackathon demonstration, not a certified banking dataset.

---

## 🗺️ Future Roadmap

### Near Term

- Add JWT/OAuth2 and WebSocket authorization.
- Add encrypted report storage.
- Add branch, agent, and tenant metadata.
- Add SIEM webhook integration.
- Add transcript redaction before export.

### Medium Term

- Add speaker diarization.
- Add customer voiceprint binding.
- Add Hindi, Bengali, Tamil, Telugu, Odia, and code-mixed ASR.
- Add analyst feedback loop for false positives and false negatives.
- Add per-branch risk dashboards.

### Long Term

- Browser-side lightweight WASM pre-screening.
- Federated retraining across bank branches.
- IVR and CRM integration.
- Real-time fraud case management integration.
- Certified model calibration on bank-owned datasets.

---

## 💼 Business Impact for UCO Bank

VoiceShield can help UCO Bank:

- Detect synthetic voice fraud before transaction completion.
- Reduce social-engineering risk in call-center and IVR workflows.
- Give agents clear next-best actions during risky calls.
- Produce explainable audit evidence for fraud review.
- Improve customer trust in voice banking channels.
- Build a reusable security module for public-sector banking.

The result is a practical, explainable, operator-ready defense against AI voice impersonation.

---

## ✅ Quick Verification Checklist

- Backend health responds at `/health`.
- Frontend opens at `http://localhost:5173`.
- Reference samples load in the control bar.
- Real sample produces low/stable risk.
- Deepfake sample raises risk.
- Meter updates every 250 ms.
- Transcript panel receives ASR segments.
- PDF report downloads.
- JSON dossier exports.
- Dataset evaluation returns per-file predictions.

---

## ⚖️ License and Disclaimer

This repository is a hackathon prototype for research, demonstration, and evaluation. It is not a certified banking fraud-control system without further model validation, security hardening, privacy review, compliance approval, and production observability.

VoiceShield provides probabilistic indicators of synthetic voice content. Operational decisions should be reviewed by trained bank personnel and paired with multi-factor verification.

---

<div align="center">

Built for **UCO Bank × IIT KGP Hackathon 2026**

<br/>

<img alt="Python" src="https://img.shields.io/badge/Python-3.11-3776AB?style=flat-square&logo=python&logoColor=white" />
<img alt="FastAPI" src="https://img.shields.io/badge/FastAPI-0.115-009688?style=flat-square&logo=fastapi&logoColor=white" />
<img alt="React" src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=111" />
<img alt="PyTorch" src="https://img.shields.io/badge/PyTorch-2.4-EE4C2C?style=flat-square&logo=pytorch&logoColor=white" />

</div>
