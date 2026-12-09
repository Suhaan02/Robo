<div align="center">

# 🌌 GESTUREVERSE

### **Your World. Your Movements. Your Control.**

[![Hackathon Track](https://img.shields.io/badge/Track-PS1%3A%20Webcam%2C%20Mic%20%26%20Sensor%20Playground-00F5FF?style=for-the-badge)](https://github.com/Suhaan02/Robo)
[![Privacy](https://img.shields.io/badge/Privacy-Browser--Local%20%E2%80%A2%20Zero%20Uploads-10B981?style=for-the-badge)](#privacy--zero-server-architecture)
[![Stack](https://img.shields.io/badge/Engine-Three.js%20WebGL2%20%2B%20GLSL-A855F7?style=for-the-badge)](#technology-stack)
[![Vision](https://img.shields.io/badge/Vision-MediaPipe%20HandLandmarker-FF2A85?style=for-the-badge)](#sensor--physics-interaction-matrix)

**A zero-backend, privacy-first 3D holographic particle laboratory controlled in real time by webcam hand gestures, live microphone acoustics, and mobile gyroscope telemetry.**

[🚀 **Launch Live HTTPS App**](https://your-vercel-link.vercel.app) · [📂 **Source Repository**](https://github.com/Suhaan02/Robo) · [🧭 **60-Second Judge Walkthrough**](#60-second-judge-walkthrough)

</div>

---

## 🎯 Problem Statement & Solution Overview

**Problem Statement 1 (PS1):** Build a browser-based interactive playground powered by live **webcam**, **microphone**, and **device motion sensors** with explicit user consent, fallback controls for missing hardware, and strict local-only processing.

**GESTUREVERSE** transforms raw browser sensor streams into a 60 FPS GPU-accelerated 3D particle universe (`Three.js` + custom `GLSL` shaders) across **5 distinct cosmic environments**, while keeping every video frame, audio buffer, and orientation reading strictly inside client RAM.

### PS1 Rubric & Compliance Matrix

| Requirement | How GESTUREVERSE Delivers |
| :--- | :--- |
| **Live Webcam Interaction** | Runs `@mediapipe/tasks-vision` (`HandLandmarker` via local WASM) to track 21 skeletal hand landmarks and drive real-time particle physics. |
| **Live Microphone Reactivity** | Uses the Web Audio API (`AnalyserNode` FFT) to extract amplitude, bass, mids, treble, and dominant frequency (`Hz`) for live wave and color modulation. |
| **Device Motion / Gyroscope** | Integrates `DeviceOrientationEvent` & `DeviceMotionEvent` with iOS `requestPermission()` support and zero-baseline calibration. |
| **Explicit Consent & Privacy** | All sensors boot in the **OFF** state; toggling OFF or leaving the dashboard immediately invokes `MediaStreamTrack.stop()`. Zero network uploads. |
| **Zero-Hardware Fallbacks** | Built-in **Fallback Simulation** sliders (`Yaw / Pitch` universe tilt, sound test), mouse parallax, and full keyboard shortcuts (`1–5`, `R`, `F`, `T`, `Space`). |
| **Public HTTPS Deployment** | Deployed over HTTPS on Vercel so desktop and mobile browsers grant full sensor permissions seamlessly. |

---

## 🧭 60-Second Judge Walkthrough

1. **Verify Default Privacy State:** Open the [Live HTTPS App](https://robo-one-neon.vercel.app) and click **Enter Experience**. Confirm all three sensor indicators (`Cam`, `Mic`, `Motion`) start **OFF**—no permission prompt fires until you click a sensor toggle.
2. **Test Webcam Hand Gestures:** Click **Activate Camera**, allow camera access, and move one hand in front of the webcam to see the 21-point skeletal overlay and live particle manipulation.
3. **Test Acoustic Wave Reactivity:** Click **Activate Microphone** and clap, speak, or play audio near the mic to watch the live FFT waveform, spectrum equalizer, and intensity state (`Silence` → `Normal` → `Loud`).
4. **Test Mobile Tilt (HTTPS):** Open the live link on a smartphone, tap **Activate Motion Sensor** (accepting the iOS motion prompt if shown), and tilt the phone to steer `Alpha / Beta / Gamma` universe orientation.
5. **Test Fallback & Presets:** Switch between the **5 Particle Modes** (`1–5`) on the bottom dock, or use the **Fallback Universe Tilt** sliders when testing on a desktop without a gyroscope.

---

## 🕹️ Sensor & Physics Interaction Matrix

### 1. Hand Gestures (Webcam + MediaPipe)

| Gesture | Visual Action in 3D Universe | Best Mode to Test |
| :--- | :--- | :--- |
| **Open Palm** | Radial expansion—pushes particle shells outward | `3. Explosion` / `1. Galaxy` |
| **Closed Fist** | Gravitational compression into a dense core | `2. Black Hole` / `3. Explosion` |
| **Pinch** | Localized spatial attraction toward hand `(X, Y)` | `1. Galaxy` / `5. Neon Wave` |
| **Peace Sign** | Dual-helix orbital twist animation | `4. Tunnel` / `1. Galaxy` |
| **Pointing** | Directional high-velocity particle stream | `3. Explosion` / `4. Tunnel` |

### 2. Acoustic & Motion Telemetry

| Sensor Channel | Extracted Signal | Real-Time 3D & HUD Response |
| :--- | :--- | :--- |
| **Microphone FFT** | Amplitude, Bass, Mids, Treble, Peak `Hz` | Modulates harmonic wave peaks, particle pulse scale, and live spectrum bars |
| **Gyroscope / Accel** | `Alpha` (Yaw), `Beta` (Pitch), `Gamma` (Roll) | Smoothly tilts and orbits the 3D camera/universe frame with exponential damping |
| **Keyboard & Mouse** | `1–5` Modes, `R` Reset, `F` Fullscreen, `T` Guide, `Space` Pause | Instant hands-free or desktop-only control without external hardware |

---

## ✨ 5 Interactive 3D Particle Environments

1. **Galaxy Mode (`1`)** — Four-arm logarithmic spiral galaxy with Keplerian orbital rotation and depth-attenuated starlight.
2. **Black Hole Mode (`2`)** — Relativistic accretion disk, obsidian event horizon, glowing photon ring, and polar energy jets.
3. **Particle Explosion Mode (`3`)** — Multi-shell volumetric burst sculpted dynamically by open-palm, fist, pinch, and pointing gestures.
4. **Cosmic Tunnel Mode (`4`)** — High-velocity hyperspace warp corridor with streaming star streaks and luminous guide rings.
5. **Neon Wave Mode (`5`)** — Harmonic 3D acoustic ocean reacting directly to live microphone bass, midrange, and treble energy.

---

## 🏗️ Local-First System Architecture

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                        100% BROWSER CLIENT SANDBOX                      │
│                                                                         │
│  ┌──────────────────┐   ┌──────────────────┐   ┌─────────────────────┐  │
│  │  Webcam Stream   │   │ Microphone Audio │   │ Device Orientation  │  │
│  │ (getUserMedia)   │   │ (Web Audio API)  │   │ (Gyro / Accel / UI) │  │
│  └────────┬─────────┘   └────────┬─────────┘   └──────────┬──────────┘  │
│           │                      │                        │             │
│           ▼                      ▼                        ▼             │
│  ┌──────────────────┐   ┌──────────────────┐   ┌─────────────────────┐  │
│  │ MediaPipe WASM   │   │ FFT AnalyserNode │   │ Calibration & Clamp │  │
│  │ 21-Pt Landmarks  │   │ Bass/Mid/Treble  │   │ (motionMath.ts)     │  │
│  └────────┬─────────┘   └────────┬─────────┘   └──────────┬──────────┘  │
│           │                      │                        │             │
│           └──────────────────────┼────────────────────────┘             │
│                                  ▼                                      │
│                 ┌─────────────────────────────────┐                     │
│                 │    UniverseSceneController      │                     │
│                 │  (Exponential Damping & State)  │                     │
│                 └────────────────┬────────────────┘                     │
│                                  ▼                                      │
│                 ┌─────────────────────────────────┐                     │
│                 │  Three.js WebGL2 + GLSL Shaders │                     │
│                 │  (GPU Particle BufferGeometry)  │                     │
│                 └─────────────────────────────────┘                     │
│                                                                         │
│         [ ZERO EXTERNAL API CALLS • ZERO DISK/CLOUD STORAGE ]           │
└─────────────────────────────────────────────────────────────────────────┘