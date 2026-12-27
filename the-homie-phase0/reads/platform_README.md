# THE HOMIE™
### Portable Lifelong AI Companion Platform
**Copyright © Devin B. Royal. All Rights Reserved.**

---

THE HOMIE™ is a local-first, privacy-preserving AI companion that lives on a USB drive and travels with you between computers. It remembers your conversations, learns your preferences, speaks with your voice choices, and displays your custom avatar — all without requiring cloud services.

---

## Quick Start

### Option 1 — Open the packaged app (macOS)

1. Mount the DMG from `deployment/dist/`
2. Drag **THE HOMIE.app** to Applications
3. Double-click to launch
4. Complete the first-run setup wizard

### Option 2 — Run from source

```bash
cd ai_companion_platform
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python main.py desktop
```

### Option 3 — USB portable mode

```bash
python main.py provision-usb /Volumes/YOUR-USB-DRIVE
```
Then launch normally — THE HOMIE™ automatically detects the USB and runs from it.

---

## Core Features

| Feature | Status |
|---|---|
| Text conversation | ✅ |
| Voice input / output | ✅ |
| Persistent memory | ✅ |
| Semantic memory search | ✅ |
| Local AI (GGUF models) | ✅ |
| Cloud AI (Anthropic/OpenAI) | ✅ optional |
| Encrypted storage | ✅ |
| USB portable operation | ✅ |
| Custom avatar | ✅ |
| Backup & restore | ✅ |
| Plugin system | ✅ |
| Knowledge ingestion (TXT/MD/JSON/CSV/PDF) | ✅ |

---

## AI Models

THE HOMIE™ runs local GGUF models via llama-cpp-python.

**Recommended models:**
- `Qwen2.5-1.5B-Instruct-Q4_K_M.gguf` — fast, low memory (~1 GB RAM)
- `Phi-3.5-mini-instruct-Q4_K_M.gguf` — balanced (~2 GB RAM)
- Any GGUF-format model from Hugging Face

**Install a model:**
```bash
# Copy your .gguf file to:
models/offline/your-model.gguf

# Register it:
python main.py model register --id mymodel --filename your-model.gguf \
  --display-name "My Model" --architecture llama --parameters 1.5B \
  --quantization Q4_K_M --context-capability 4096 \
  --source-repository https://huggingface.co/... --license MIT

# Verify and activate:
python main.py model verify mymodel
python main.py model activate mymodel
```

---

## Voice

Voice works out of the box on macOS (uses system `say` for TTS, faster-whisper for STT).

- **Push-to-talk:** click the microphone button in the desktop app
- **Wake word:** configurable in `config/voice.json` (default: `"companion"`)
- **Audio-level wake word:** set `COMPANION_WAKEWORD_MODEL` env var to a local `.onnx` model path with openwakeword installed

---

## USB Setup

```bash
# Provision a USB drive named BIG-HOMIE
python main.py provision-usb /Volumes/BIG-HOMIE

# Check USB status
python main.py usb-status

# Safe eject — type in chat:
/eject
```

---

## Security

- All data encrypted at rest with AES-256-GCM
- Optional SQLCipher database encryption (run `python main.py encrypt-databases --authorize`)
- API keys stored in OS Keychain (macOS) or encrypted credential file
- Recovery key generated at first run — **store it safely**

---

## CLI Commands

```
python main.py chat               # text chat
python main.py desktop            # full desktop GUI
python main.py health             # system health report
python main.py backup             # create backup
python main.py recover            # auto-repair
python main.py model list         # list registered models
python main.py model benchmark ID # benchmark a model
python main.py usb-status         # USB detection
python main.py provision-usb PATH # set up USB drive
python main.py encryption-status  # SQLCipher status
python main.py sqlcipher-qualify  # prove encryption works
```

---

## Documentation

| Document | Purpose |
|---|---|
| `INSTALL.md` | Detailed installation |
| `USER_GUIDE.md` | How to use THE HOMIE™ |
| `SECURITY.md` | Security architecture |
| `PRIVACY.md` | What data is stored and where |
| `RECOVERY.md` | Disaster recovery procedures |
| `MODEL_GUIDE.md` | Installing and managing AI models |
| `USB_GUIDE.md` | USB portable operation |
| `PLUGIN_DEVELOPMENT.md` | Writing plugins |
| `TROUBLESHOOTING.md` | Common issues |
| `BUILD_FROM_SOURCE.md` | Build the packaged app |
| `THIRD_PARTY_NOTICES.md` | License notices |
