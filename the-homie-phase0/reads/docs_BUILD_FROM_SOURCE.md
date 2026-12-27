# THE HOMIE™ — Build From Source
**Copyright © Devin B. Royal. All Rights Reserved.**

---

## Requirements

- Python 3.10 or newer (3.13 recommended)
- macOS 12+, Windows 10+, or Linux (Debian/Ubuntu/Fedora)
- ~3 GB disk space for dependencies + build
- Optionally: Xcode command line tools (macOS), Visual Studio Build Tools (Windows)

---

## 1. Clone / Obtain Source

```bash
cd ai_companion_platform
```

---

## 2. Create Virtual Environment

```bash
python3 -m venv .venv
source .venv/bin/activate       # Windows: .venv\Scripts\activate
pip install --upgrade pip
```

---

## 3. Install Dependencies

```bash
pip install -r requirements.txt
```

Optional: local AI inference (requires native compilation):
```bash
pip install llama-cpp-python
# Apple Silicon + Metal:
CMAKE_ARGS="-DLLAMA_METAL=on" pip install llama-cpp-python --force-reinstall --no-cache-dir
```

---

## 4. Run Tests

```bash
python -m pytest testing/ -v --tb=short
```

Expected: all tests pass, 3 skipped (hardware-dependent model tests).

---

## 5. Run From Source

```bash
python main.py desktop     # full GUI
python main.py chat        # CLI chat
python main.py health      # system check
```

---

## 6. Build the macOS App

```bash
python -m PyInstaller deployment/THE_HOMIE.spec \
  --distpath deployment/dist \
  --workpath deployment/build \
  --noconfirm
```

Output: `deployment/dist/THE HOMIE.app`

Verify the package:
```bash
"deployment/dist/THE HOMIE.app/Contents/MacOS/THE HOMIE" --sqlcipher-qualify
```

---

## 7. Create a DMG (macOS)

```bash
# Requires create-dmg: brew install create-dmg
bash deployment/create_dmg.sh
```

Output: `deployment/dist/THE_HOMIE_<version>_macOS_<arch>.dmg`

---

## 8. Build Windows Executable

On a Windows machine:
```cmd
pip install -r requirements.txt
python -m PyInstaller deployment\THE_HOMIE.spec --distpath deployment\dist --workpath deployment\build --noconfirm
```

---

## 9. Generate Checksums

```bash
cd deployment/dist
shasum -a 256 *.dmg *.zip > ../SHA256SUMS.txt
```

---

## 10. Code Signing (macOS)

Requires an Apple Developer ID certificate:
```bash
# Sign
codesign --deep --force --options runtime \
  --entitlements deployment/entitlements.plist \
  --sign "Developer ID Application: Your Name (TEAM_ID)" \
  "deployment/dist/THE HOMIE.app"

# Notarize
xcrun notarytool submit "deployment/dist/THE_HOMIE.dmg" \
  --apple-id "your@email.com" \
  --password "@keychain:AC_PASSWORD" \
  --team-id "TEAM_ID" --wait

# Staple
xcrun stapler staple "deployment/dist/THE_HOMIE.dmg"
```

Without a Developer ID certificate, the app will show a Gatekeeper warning on first launch. Right-click → Open bypasses this for development and testing.

---

## CI/CD

GitHub Actions workflows are in `.github/workflows/ci.yml`:

- `lint` — ruff + pyflakes
- `test` — pytest on macOS, Windows, Ubuntu
- `security` — pip-audit dependency scan
- `package-macos` — PyInstaller on macOS runner
- `package-windows` — PyInstaller on Windows runner
- `checksums` — SHA-256 manifest

Trigger on `main` branch or `release/**` branches.
