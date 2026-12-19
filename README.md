# CV IntegrityGuard (Phase 1)
### Trustworthy Computer Vision Integrity Assurance for Data, Models and Inference Outputs in Multi-Contributor Pipelines
**Domain:** Blockchain & Cybersecurity &bull; **Authority:** Ministry of Defence

---

## Overview

**CV IntegrityGuard** is a high-security defence command-center dashboard designed to enforce end-to-end cryptographic integrity across computer vision (CV) pipelines in multi-contributor defence ecosystems. 

Phase 1 provides a production-grade, defence-grade dark cybersecurity frontend with live cryptographic hashing (using the browser's native **Web Crypto API SHA-256**), interactive computer vision bounding-box inference notarization, simulated permissioned blockchain consensus, multi-lab contributor management, and immutable audit trails.

---

## Key Features & Pages in Phase 1

1. **Clearance Authentication Portal (`#login`)**:
   - Defence cyber terminal with multi-tier clearance selection (Level 5 Top Secret, Level 4 Secret, Level 3 Confidential).
   - Quick one-click evaluation bypass buttons for Lead Security Officer and AI Contributor roles.
   - Restricted military notice, session protection, and terminal locking.

2. **Command Overview Dashboard (`#dashboard`)**:
   - 8 High-Impact KPI Metric Cards:
     * **Total Datasets** (156)
     * **Verified Models** (48)
     * **Inference Records** (24,912)
     * **Verified Assets** (99.4%)
     * **Tampered Assets** (3 flagged with pulsing alert)
     * **Blockchain Transactions** (68,142)
     * **Contributors** (32 Active across 6 defence labs)
     * **Integrity Percentage** (99.82% Grade A+)
   - **Interactive Charts** (Chart.js):
     * Pipeline Integrity Status (Doughnut Chart: Verified vs Tampered vs Pending Audit)
     * Multi-Contributor Pipeline Activity (6-month stacked bar chart)
   - Rapid operations action bar and live chronological activity stream.

3. **Data Registry (`#data-registry`)**:
   - High-tech drag-and-drop file upload zone.
   - **Real Web Crypto API SHA-256 computation on real dropped files**: Instantly reads the byte stream and computes the 256-bit cryptographic digest.
   - Searchable, filterable table with File Name, Type, Contributor, SHA-256 Hash (with one-click clipboard copy), Date, Status, and Merkle Proof inspection.

4. **Model Registry (`#model-registry`)**:
   - Neural network weights catalog (`YOLOv8x-MilDefense-FLIR`, `ResNet50-AerialTarget`, `SAM-TargetSegmenter`, etc.).
   - Model cards displaying parameter count, framework, accuracy, inference latency, and weights checksum.
   - Interactive modal to register new model checkpoints with automatic SHA-256 seal.

5. **Inference Verification Studio (`#inference-verification`)**:
   - Canvas-based visual computer vision verification viewport with reticle crosshairs HUD, thermal contour rendering, and target bounding boxes with confidence scores.
   - Preset defence scenarios: FLIR Night Reconnaissance, Border Perimeter CCTV, Airfield Satellite.
   - Ability to upload custom surveillance frames.
   - Real-time cryptographic seal tracking: Input Frame Hash + Model Weights Hash = Prediction Tensor Hash.
   - **Adversarial Weight Injection Simulator**: Toggle button that simulates adversary-injected model weights, triggering instant tamper alarms.

6. **Integrity Verification Comparator (`#integrity-verification`)**:
   - Interactive side-by-side hash comparison engine.
   - Calculates real-time SHA-256 of any uploaded file or selects from registered assets.
   - **Character-by-character visual diffing**: Highlights identical hex characters in green and differing positions in red.
   - **"Simulate 1-Bit Mutation"** button: Demonstrates how a single bit alteration in payload triggers an immediate cryptographic tamper alarm.

7. **Blockchain Ledger Explorer (`#blockchain-ledger`)**:
   - Permissioned defence blockchain stream: Block height (#4914), block hash, Merkle root, validator consensus, gas used.
   - Interactive "Seal & Mine New Block" button that simulates PBFT block generation.
   - Searchable ledger transactions table with Merkle receipt proof modals.

8. **Contributors Directory (`#contributors`)**:
   - Defense intelligence laboratory roster cards (DRDO Tactical Vision Lab, AeroRecon AI, NorthCom Border Guard, Naval Cyber AI, SkyGuard, Frontier Defence).
   - Clearance badges, reputation progress bars, contribution counts, and public key fingerprints.
   - Filterable by Clearance Level (Level 5, Level 4, Level 3).

9. **Audit History (`#audit-history`)**:
   - Tamper-evident chronological security timeline.
   - Filter by severity (Critical Alarms, Warnings, Secure Events, Info).
   - **Browser-native Data Exporters**: Real downloadable **JSON** and **CSV** audit files created client-side.

---

## Technology Stack

- **Markup & Styling**: HTML5, CSS3, Bootstrap 5 (CDN)
- **Design System**: Vanilla CSS with cyber navy palette (`#050811`, `#0d1527`, `#00f0ff`, `#10b981`, `#f43f5e`), glassmorphism, glowing borders, and military HUD reticles.
- **Typography**: Orbitron (Display), Rajdhani (Technical labels), Inter (Body), JetBrains Mono (Cryptographic hashes).
- **Visualization**: Chart.js 4.4+ (CDN)
- **Icons**: Font Awesome 6 (CDN)
- **Cryptography**: Native Browser Web Crypto API (`crypto.subtle.digest`)

---

## How to Run Locally

### Option 1: Direct Browser Launch
Simply double click `index.html` or open it with any modern web browser (Chrome, Edge, Firefox).

### Option 2: Local HTTP Server (Python)
```bash
python -m http.server 8000
```
Then navigate to `http://localhost:8000` in your web browser.

---

## Next Steps (Phase 2 Roadmap)
- **Backend Architecture**: Flask REST API (`/api/verify`, `/api/models`, `/api/ledger`).
- **Database**: SQLite schema storing contributor public keys, Merkle roots, and inference logs.
- **Inference Pipeline**: Real YOLOv8 and PyTorch inference server loading ONNX weights and verifying checksums before execution.
- **Blockchain Integration**: Real permissioned ledger consensus using Hyperledger Fabric or Tendermint nodes.
