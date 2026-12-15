# ChatGPT Watermark X-Ray (`U+202F`, `ZWSP`, Stealth Tags & Homoglyphs)

[![Official Website](https://img.shields.io/badge/Live_Browser_Tool-localverifypro.com-10b981?style=for-the-badge)](https://localverifypro.com/chatgpt-watermark-remover/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

Zero-dependency open-source Node.js CLI & technical reference for detecting and stripping **invisible LLM Unicode watermarks** (`U+202F` Narrow No-Break Space, `U+200B` Zero-Width Space, `U+E0000–U+E007F` Unicode Tag blocks, and Cyrillic/Greek homoglyphs) from plain text — maintained by **[LocalVerify Pro](https://localverifypro.com/)**.

> **Try it instantly in your browser (0 KB uploaded):**
> - **[Free ChatGPT Watermark Remover & Unicode X-Ray](https://localverifypro.com/chatgpt-watermark-remover/)**
> - **[Free AI Cliché & Burstiness Analyzer](https://localverifypro.com/ai-text-analyzer/)**
> - **[Free Turnitin & StrikePlagiarism (CS1/CS2) Similarity Calculator](https://localverifypro.com/turnitin-similarity-calculator/)**
> - **[Free Thesis Word & Hidden-Byte Counter](https://localverifypro.com/word-character-counter/)**

---

## Why Notepad & `Ctrl+Shift+V` Don't Remove `U+202F` or `ZWSP`

Modern Windows Notepad and browser "Paste as Plain Text" operate in full **UTF-8 Unicode**. They strip fonts, headings, and tables — while passing invisible characters like `U+202F` (Narrow No-Break Space) and `U+200B` (Zero-Width Space) straight through untouched.

| Code Point | Name | Typical Source | Clean Normalization |
| :--- | :--- | :--- | :--- |
| `U+202F` | Narrow No-Break Space (NNBSP) | OpenAI `o3`, `o4-mini`, ChatGPT outputs | Standard ASCII space (`U+0020`) |
| `U+200B` / `U+200C` / `U+200D` | Zero-Width Space / Joiners (ZWSP) | Invisible LLM spacing & web copy-paste | Removed completely |
| `U+E0000–U+E007F` | Unicode Tag Block | Steganographic invisible tracking tags | Stripped at byte level |
| `U+00A0` / `U+FEFF` / `U+00AD` | NBSP, BOM, Soft Hyphen | Rich-text LLM exports & PDFs | Standard ASCII / removed |
| `U+0430`, `U+0435`, `U+043E`, `U+0440` | Cyrillic / Greek Homoglyphs | Lookalike characters flagged by Turnitin | Mapped back to Latin ASCII |

---

## Quick Usage (Node.js 18+, Zero Dependencies)

```bash
# Scan a plain-text file and list every hidden Unicode code point
node xray.mjs sample.txt

# Clean hidden watermarks and write clean UTF-8 output
node xray.mjs sample.txt --clean > clean.txt
```

---

## Need Lossless Word `.DOCX` Cleaning + Offline Turnitin & AI Pre-Checks?

Plain-text CLI tools only operate on raw `.txt` files. If you have a formatted **50-to-200-page thesis in Microsoft Word (`.DOCX`)** with headings, tables, margins, citations, and footnotes — and you want to verify similarity & AI risk **100% locally in RAM without uploading your paper to Turnitin**:

👉 **[LocalVerify Pro (localverifypro.com)](https://localverifypro.com/)** — Native offline desktop software for **Windows 10/11 (`.EXE`) & macOS (`.DMG`)**:
- **Lossless in-place `.DOCX` XML watermark cleaner** (keeps 100% of styles, tables, headers, footers & footnotes intact)
- **Turnitin Global (`≥8 words`) & European StrikePlagiarism (`CS1 5w / CS2 25w`)** presets across 8 open scholarly databases (PubMed, OpenAlex, Crossref, Semantic Scholar, DOAJ, arXiv, Wikipedia, Web)
- **250-word sliding-window offline AI detector** + offline library textbook OCR
- **One-time lifetime license** (zero monthly subscriptions)

### Technical Guides
- [How to Remove ChatGPT Watermarks (`U+202F`, `ZWSP`) in Word `.DOCX` Without Breaking Formatting](https://localverifypro.com/how-to-remove-chatgpt-watermarks-docx/)
- [How to Check Plagiarism Without Uploading to the Turnitin Repository](https://localverifypro.com/offline-turnitin-checker/)
- [LocalVerify Pro vs Turnitin vs GPTZero vs Scribbr (2026 Comparison)](https://localverifypro.com/localverify-pro-vs-turnitin-gptzero/)
- [Ghid Română: Verificare Plagiat Licență & Disertație Offline (CS1/CS2 & Turnitin)](https://localverifypro.com/verificare-plagiat-licenta-offline/)

### Official Channels
- **Website:** [localverifypro.com](https://localverifypro.com/)
- **Instagram:** [@localverify_pro](https://www.instagram.com/localverify_pro/)
- **TikTok:** [@localverifypro](https://www.tiktok.com/@localverifypro)
