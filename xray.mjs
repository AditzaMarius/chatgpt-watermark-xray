#!/usr/bin/env node
/**
 * ChatGPT Watermark X-Ray (Open-Source MIT Utility by LocalVerify Pro — https://localverifypro.com/)
 * Exposes and strips invisible LLM Unicode markers (U+202F, U+200B ZWSP, stealth tags, homoglyphs) locally.
 */
import fs from "node:fs";

const HOMOGLYPHS = new Map([
  ["\u0430", "a"], ["\u0435", "e"], ["\u043E", "o"], ["\u0440", "p"],
  ["\u0441", "c"], ["\u0443", "y"], ["\u0445", "x"], ["\u0410", "A"],
  ["\u0415", "E"], ["\u041E", "O"], ["\u0420", "P"], ["\u0421", "C"],
  ["\u03BF", "o"], ["\u03B1", "a"], ["\u03B5", "e"],
]);

const SPACE_TRAPS = new Set(["\u202F", "\u00A0", "\u2009", "\u2007", "\u2008"]);
const ZERO_WIDTH = new Set(["\u200B", "\u200C", "\u200D", "\uFEFF", "\u00AD", "\u2060"]);

export function scanUnicodeTraps(text) {
  const counts = {};
  for (const ch of text) {
    const cp = ch.codePointAt(0);
    const hex = "U+" + cp.toString(16).toUpperCase().padStart(4, "0");
    if (SPACE_TRAPS.has(ch)) counts[`${hex} (Non-standard Space)`] = (counts[`${hex} (Non-standard Space)`] || 0) + 1;
    else if (ZERO_WIDTH.has(ch)) counts[`${hex} (Zero-Width / Soft Hyphen)`] = (counts[`${hex} (Zero-Width / Soft Hyphen)`] || 0) + 1;
    else if (cp >= 0xE0000 && cp <= 0xE007F) counts[`${hex} (Unicode Stealth Tag)`] = (counts[`${hex} (Unicode Stealth Tag)`] || 0) + 1;
    else if (HOMOGLYPHS.has(ch)) counts[`${hex} (Homoglyph -> '${HOMOGLYPHS.get(ch)}')`] = (counts[`${hex} (Homoglyph -> '${HOMOGLYPHS.get(ch)}')`] || 0) + 1;
  }
  return counts;
}

export function cleanUnicodeTraps(text) {
  let out = "";
  for (const ch of text) {
    const cp = ch.codePointAt(0);
    if (SPACE_TRAPS.has(ch)) out += " ";
    else if (ZERO_WIDTH.has(ch) || (cp >= 0xE0000 && cp <= 0xE007F)) continue;
    else if (HOMOGLYPHS.has(ch)) out += HOMOGLYPHS.get(ch);
    else out += ch;
  }
  return out;
}

if (process.argv[1] && process.argv[1].endsWith("xray.mjs")) {
  const args = process.argv.slice(2);
  const file = args.find((a) => !a.startsWith("--"));
  const doClean = args.includes("--clean");
  if (!file) {
    console.error("Usage: node xray.mjs <file.txt> [--clean]\nOnline X-Ray: https://localverifypro.com/chatgpt-watermark-remover/");
    process.exit(1);
  }
  const input = fs.readFileSync(file, "utf8");
  if (doClean) {
    process.stdout.write(cleanUnicodeTraps(input));
  } else {
    const findings = scanUnicodeTraps(input);
    const total = Object.values(findings).reduce((a, b) => a + b, 0);
    console.log(JSON.stringify({ file, totalHiddenCharacters: total, breakdown: findings, tool: "https://localverifypro.com/chatgpt-watermark-remover/" }, null, 2));
  }
}
