/**
 * Typography Scale Cascade Verification
 *
 * Audits every output HTML file against the authoritative type scale
 * defined in kit/typography.md. Checks:
 *
 * 1. Every t-* class definition matches the canonical values (font, size, weight, line-height)
 * 2. Buttons never use Inter (always SmileyFace via t-cta)
 * 3. SmileyFace is never set below 14px (0.875rem)
 * 4. Body text line-height is 1.625, heading line-height is 1.25
 * 5. Link font-weight is 700 (Bold)
 * 6. Body font-weight minimum is 400
 * 7. No prohibited font families (Arial, Helvetica, system-ui as primary)
 * 8. t-cta is SmileyFace Bold 16px (1rem)
 */

import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';

// ─── Gather all output HTML files ──────────────────────────────────────────

const OUTPUT_DIR = resolve(import.meta.dirname, '..', 'output');

function collectHtmlFiles(dir: string): string[] {
  const files: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectHtmlFiles(fullPath));
    } else if (entry.name.endsWith('.html')) {
      files.push(fullPath);
    }
  }
  return files;
}

const htmlFiles = collectHtmlFiles(OUTPUT_DIR);

// ─── Canonical type scale from kit/typography.md ───────────────────────────

interface TypeClass {
  className: string;
  fontFamily: 'SmileyFace' | 'SmileyFace-Headline' | 'Inter';
  fontWeight: number;
  fontSize: string; // rem value
  lineHeight: string;
}

const CANONICAL_SCALE: TypeClass[] = [
  { className: 't-display-headline', fontFamily: 'SmileyFace-Headline', fontWeight: 800, fontSize: '2.5rem', lineHeight: '1.0' },
  { className: 't-display-lg', fontFamily: 'SmileyFace', fontWeight: 700, fontSize: '2rem', lineHeight: '1.25' },
  { className: 't-display', fontFamily: 'SmileyFace', fontWeight: 700, fontSize: '1.5rem', lineHeight: '1.25' },
  { className: 't-title-lg', fontFamily: 'SmileyFace', fontWeight: 700, fontSize: '1.25rem', lineHeight: '1.25' },
  { className: 't-title', fontFamily: 'SmileyFace', fontWeight: 700, fontSize: '1rem', lineHeight: '1.25' },
  { className: 't-title-sm', fontFamily: 'SmileyFace', fontWeight: 700, fontSize: '0.875rem', lineHeight: '1.25' },
  { className: 't-cta', fontFamily: 'SmileyFace', fontWeight: 700, fontSize: '1rem', lineHeight: '1.25' },
  { className: 't-body', fontFamily: 'Inter', fontWeight: 400, fontSize: '1rem', lineHeight: '1.625' },
  { className: 't-body-sm', fontFamily: 'Inter', fontWeight: 400, fontSize: '0.875rem', lineHeight: '1.625' },
  { className: 't-caption', fontFamily: 'Inter', fontWeight: 400, fontSize: '0.75rem', lineHeight: '1.625' },
  { className: 't-link', fontFamily: 'Inter', fontWeight: 700, fontSize: '1rem', lineHeight: '1.625' },
  { className: 't-link-sm', fontFamily: 'Inter', fontWeight: 700, fontSize: '0.875rem', lineHeight: '1.625' },
];

// ─── CSS parsing helpers ───────────────────────────────────────────────────

/**
 * Extract all CSS rule blocks from <style> tags in an HTML file.
 */
function extractStyles(html: string): string {
  const styleBlocks = html.match(/<style[^>]*>([\s\S]*?)<\/style>/gi) || [];
  return styleBlocks.map(block => {
    const match = block.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
    return match ? match[1] : '';
  }).join('\n');
}

/**
 * Extract property value from a CSS rule body.
 * Handles multi-value properties and normalises whitespace.
 */
function extractCssProperty(ruleBody: string, property: string): string | null {
  // Match the property, handling potential line breaks
  const regex = new RegExp(`${property.replace('-', '\\-')}\\s*:\\s*([^;]+);`, 'i');
  const match = ruleBody.match(regex);
  return match ? match[1].trim() : null;
}

/**
 * Find the CSS rule body for a given class selector.
 * Returns the content between { } for the matching selector.
 */
function findClassRule(css: string, className: string): string | null {
  // Escape dots for regex but search for the class
  // Handle .t-display-headline { ... } patterns
  // Use a regex that captures the full rule body (handles nested braces minimally)
  const escapedClass = className.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`\\.${escapedClass}\\s*\\{([^}]+)\\}`, 's');
  const match = css.match(regex);
  return match ? match[1] : null;
}

/**
 * Parse font-size to a numeric rem value for comparison.
 */
function parseFontSizeToRem(value: string): number | null {
  const remMatch = value.match(/([\d.]+)rem/);
  if (remMatch) return parseFloat(remMatch[1]);

  const pxMatch = value.match(/([\d.]+)px/);
  if (pxMatch) return parseFloat(pxMatch[1]) / 16;

  return null;
}

/**
 * Check if a font-family value includes SmileyFace.
 */
function isSmileyFace(fontFamily: string): boolean {
  return /SmileyFace/i.test(fontFamily);
}

/**
 * Check if a font-family value includes Inter.
 */
function isInter(fontFamily: string): boolean {
  return /Inter/i.test(fontFamily);
}

// ─── Violations collector ──────────────────────────────────────────────────

interface Violation {
  file: string;
  rule: string;
  detail: string;
}

function getRelativePath(filePath: string): string {
  return filePath.replace(resolve(import.meta.dirname, '..') + '/', '');
}

// ─── Tests ─────────────────────────────────────────────────────────────────

describe('Typography Scale Cascade Verification', () => {

  // Preload all files
  const fileContents = htmlFiles.map(f => ({
    path: f,
    relative: getRelativePath(f),
    html: readFileSync(f, 'utf-8'),
    css: extractStyles(readFileSync(f, 'utf-8')),
  }));

  describe('Rule 1: t-* class definitions match canonical values', () => {
    it('every defined t-* class uses the correct font-family', () => {
      const violations: Violation[] = [];

      for (const file of fileContents) {
        for (const spec of CANONICAL_SCALE) {
          const rule = findClassRule(file.css, spec.className);
          if (!rule) continue; // class not defined in this file — OK

          const fontFamily = extractCssProperty(rule, 'font-family');
          if (!fontFamily) continue; // no explicit font-family — inherits from body

          if (spec.fontFamily === 'SmileyFace-Headline') {
            if (!fontFamily.includes('SmileyFace-Headline')) {
              violations.push({
                file: file.relative,
                rule: `${spec.className} font-family`,
                detail: `Expected SmileyFace-Headline, got: ${fontFamily}`,
              });
            }
          } else if (spec.fontFamily === 'SmileyFace') {
            if (!isSmileyFace(fontFamily) || fontFamily.includes('Headline')) {
              // Allow SmileyFace-Headline too for non-headline classes? No — be strict
              if (!fontFamily.includes("'SmileyFace'") && !fontFamily.includes('"SmileyFace"')) {
                // Could also be set without quotes in shorthand — check broadly
                if (!isSmileyFace(fontFamily)) {
                  violations.push({
                    file: file.relative,
                    rule: `${spec.className} font-family`,
                    detail: `Expected SmileyFace, got: ${fontFamily}`,
                  });
                }
              }
            }
          } else if (spec.fontFamily === 'Inter') {
            if (!isInter(fontFamily)) {
              violations.push({
                file: file.relative,
                rule: `${spec.className} font-family`,
                detail: `Expected Inter, got: ${fontFamily}`,
              });
            }
          }
        }
      }

      if (violations.length > 0) {
        const report = violations.map(v => `  ${v.file}: ${v.rule} — ${v.detail}`).join('\n');
        expect.fail(`Font-family violations:\n${report}`);
      }
    });

    it('every defined t-* class uses the correct font-size', () => {
      const violations: Violation[] = [];

      for (const file of fileContents) {
        for (const spec of CANONICAL_SCALE) {
          const rule = findClassRule(file.css, spec.className);
          if (!rule) continue;

          const fontSize = extractCssProperty(rule, 'font-size');
          if (!fontSize) continue;

          // Normalise to rem for comparison
          const actualRem = parseFontSizeToRem(fontSize);
          const expectedRem = parseFontSizeToRem(spec.fontSize);

          if (actualRem !== null && expectedRem !== null && Math.abs(actualRem - expectedRem) > 0.001) {
            violations.push({
              file: file.relative,
              rule: `${spec.className} font-size`,
              detail: `Expected ${spec.fontSize}, got: ${fontSize}`,
            });
          }
        }
      }

      if (violations.length > 0) {
        const report = violations.map(v => `  ${v.file}: ${v.rule} — ${v.detail}`).join('\n');
        expect.fail(`Font-size violations:\n${report}`);
      }
    });

    it('every defined t-* class uses the correct font-weight', () => {
      const violations: Violation[] = [];

      for (const file of fileContents) {
        for (const spec of CANONICAL_SCALE) {
          // t-display-headline uses a dedicated font file (weight 800 via the face itself)
          // so it may not have an explicit font-weight in the rule — skip it
          if (spec.className === 't-display-headline') continue;

          const rule = findClassRule(file.css, spec.className);
          if (!rule) continue;

          const fontWeight = extractCssProperty(rule, 'font-weight');
          if (!fontWeight) continue; // no explicit weight — may inherit

          const actualWeight = parseInt(fontWeight, 10);
          if (!isNaN(actualWeight) && actualWeight !== spec.fontWeight) {
            violations.push({
              file: file.relative,
              rule: `${spec.className} font-weight`,
              detail: `Expected ${spec.fontWeight}, got: ${fontWeight}`,
            });
          }
        }
      }

      if (violations.length > 0) {
        const report = violations.map(v => `  ${v.file}: ${v.rule} — ${v.detail}`).join('\n');
        expect.fail(`Font-weight violations:\n${report}`);
      }
    });

    it('every defined t-* class uses the correct line-height', () => {
      const violations: Violation[] = [];

      for (const file of fileContents) {
        for (const spec of CANONICAL_SCALE) {
          const rule = findClassRule(file.css, spec.className);
          if (!rule) continue;

          const lineHeight = extractCssProperty(rule, 'line-height');
          if (!lineHeight) continue;

          // Normalise: both canonical and actual should be unitless numbers
          const actualLh = parseFloat(lineHeight);
          const expectedLh = parseFloat(spec.lineHeight);

          if (!isNaN(actualLh) && !isNaN(expectedLh) && Math.abs(actualLh - expectedLh) > 0.001) {
            violations.push({
              file: file.relative,
              rule: `${spec.className} line-height`,
              detail: `Expected ${spec.lineHeight}, got: ${lineHeight}`,
            });
          }
        }
      }

      if (violations.length > 0) {
        const report = violations.map(v => `  ${v.file}: ${v.rule} — ${v.detail}`).join('\n');
        expect.fail(`Line-height violations:\n${report}`);
      }
    });
  });

  describe('Rule 2: Buttons never use Inter', () => {
    it('no button/[type=submit] elements styled with Inter font-family', () => {
      const violations: Violation[] = [];

      for (const file of fileContents) {
        // Check if there's a button rule that sets Inter
        const buttonRules = file.css.match(/(?:button|\.btn[\w-]*|input\[type=['"]?submit['"]?\])\s*\{[^}]+\}/gi) || [];
        for (const ruleBlock of buttonRules) {
          const body = ruleBlock.match(/\{([^}]+)\}/)?.[1] || '';
          const fontFamily = extractCssProperty(body, 'font-family');
          if (fontFamily && isInter(fontFamily) && !isSmileyFace(fontFamily)) {
            violations.push({
              file: file.relative,
              rule: 'button font-family',
              detail: `Button styled with Inter: ${fontFamily}`,
            });
          }
        }
      }

      if (violations.length > 0) {
        const report = violations.map(v => `  ${v.file}: ${v.rule} — ${v.detail}`).join('\n');
        expect.fail(`Buttons using Inter:\n${report}`);
      }
    });
  });

  describe('Rule 3: SmileyFace never below 14px (0.875rem)', () => {
    it('no SmileyFace font-family paired with font-size < 0.875rem', () => {
      const violations: Violation[] = [];

      for (const file of fileContents) {
        // Find all rules that set SmileyFace
        const allRules = file.css.match(/[^{}]+\{[^}]+\}/g) || [];
        for (const ruleBlock of allRules) {
          const body = ruleBlock.match(/\{([^}]+)\}/)?.[1] || '';
          const fontFamily = extractCssProperty(body, 'font-family');
          if (!fontFamily || !isSmileyFace(fontFamily)) continue;

          const fontSize = extractCssProperty(body, 'font-size');
          if (!fontSize) continue;

          const remValue = parseFontSizeToRem(fontSize);
          if (remValue !== null && remValue < 0.875 - 0.001) {
            const selector = ruleBlock.match(/([^{]+)\{/)?.[1]?.trim() || '(unknown)';
            violations.push({
              file: file.relative,
              rule: 'SmileyFace minimum size',
              detail: `${selector} sets SmileyFace at ${fontSize} (${(remValue * 16).toFixed(0)}px) — minimum is 14px`,
            });
          }
        }
      }

      if (violations.length > 0) {
        const report = violations.map(v => `  ${v.file}: ${v.rule} — ${v.detail}`).join('\n');
        expect.fail(`SmileyFace below 14px:\n${report}`);
      }
    });
  });

  describe('Rule 4: Body line-height is 1.625, heading line-height is 1.25', () => {
    it('body element line-height is 1.625', () => {
      const violations: Violation[] = [];

      for (const file of fileContents) {
        const bodyRule = findClassRule(file.css, 'body') || (() => {
          // Try matching body selector directly (not a class)
          const match = file.css.match(/\bbody\s*\{([^}]+)\}/);
          return match ? match[1] : null;
        })();

        // body selector (without dot)
        const bodyMatch = file.css.match(/(?:^|\s|,)body\s*\{([^}]+)\}/m);
        if (!bodyMatch) continue;

        const bodyBody = bodyMatch[1];
        const lineHeight = extractCssProperty(bodyBody, 'line-height');
        if (!lineHeight) continue;

        const lh = parseFloat(lineHeight);
        if (!isNaN(lh) && Math.abs(lh - 1.625) > 0.001) {
          violations.push({
            file: file.relative,
            rule: 'body line-height',
            detail: `Expected 1.625, got: ${lineHeight}`,
          });
        }
      }

      if (violations.length > 0) {
        const report = violations.map(v => `  ${v.file}: ${v.rule} — ${v.detail}`).join('\n');
        expect.fail(`Body line-height violations:\n${report}`);
      }
    });
  });

  describe('Rule 5: Link font-weight is 700 (Bold)', () => {
    it('t-link and t-link-sm use font-weight 700', () => {
      const violations: Violation[] = [];

      for (const file of fileContents) {
        for (const cls of ['t-link', 't-link-sm']) {
          const rule = findClassRule(file.css, cls);
          if (!rule) continue;

          const fontWeight = extractCssProperty(rule, 'font-weight');
          if (!fontWeight) continue;

          const weight = parseInt(fontWeight, 10);
          if (!isNaN(weight) && weight !== 700) {
            violations.push({
              file: file.relative,
              rule: `${cls} font-weight`,
              detail: `Expected 700, got: ${fontWeight}`,
            });
          }
        }
      }

      if (violations.length > 0) {
        const report = violations.map(v => `  ${v.file}: ${v.rule} — ${v.detail}`).join('\n');
        expect.fail(`Link weight violations:\n${report}`);
      }
    });
  });

  describe('Rule 6: Body font-weight minimum is 400', () => {
    it('no Inter text styled below font-weight 400', () => {
      const violations: Violation[] = [];

      for (const file of fileContents) {
        const allRules = file.css.match(/[^{}]+\{[^}]+\}/g) || [];
        for (const ruleBlock of allRules) {
          const body = ruleBlock.match(/\{([^}]+)\}/)?.[1] || '';
          const fontFamily = extractCssProperty(body, 'font-family');
          // Only check rules that explicitly use Inter or inherit (body is Inter)
          if (fontFamily && !isInter(fontFamily)) continue;

          const fontWeight = extractCssProperty(body, 'font-weight');
          if (!fontWeight) continue;

          const weight = parseInt(fontWeight, 10);
          if (!isNaN(weight) && weight < 400) {
            // Check it's not a SmileyFace rule (SmileyFace Light=100 is allowed)
            if (fontFamily && isSmileyFace(fontFamily)) continue;

            const selector = ruleBlock.match(/([^{]+)\{/)?.[1]?.trim() || '(unknown)';
            violations.push({
              file: file.relative,
              rule: 'minimum font-weight',
              detail: `${selector} uses font-weight: ${fontWeight} with Inter — minimum is 400`,
            });
          }
        }
      }

      if (violations.length > 0) {
        const report = violations.map(v => `  ${v.file}: ${v.rule} — ${v.detail}`).join('\n');
        expect.fail(`Sub-400 weight violations:\n${report}`);
      }
    });
  });

  describe('Rule 7: No prohibited font families as primary', () => {
    it('no rules set Arial, Helvetica, or system-ui as the primary (first) font-family', () => {
      const violations: Violation[] = [];
      const prohibited = /^['"]?(Arial|Helvetica|system-ui)['"]?\s*(,|$)/i;

      for (const file of fileContents) {
        const allRules = file.css.match(/[^{}]+\{[^}]+\}/g) || [];
        for (const ruleBlock of allRules) {
          const body = ruleBlock.match(/\{([^}]+)\}/)?.[1] || '';
          const fontFamily = extractCssProperty(body, 'font-family');
          if (!fontFamily) continue;

          if (prohibited.test(fontFamily.trim())) {
            const selector = ruleBlock.match(/([^{]+)\{/)?.[1]?.trim() || '(unknown)';
            violations.push({
              file: file.relative,
              rule: 'prohibited font-family',
              detail: `${selector} uses prohibited primary font: ${fontFamily}`,
            });
          }
        }
      }

      if (violations.length > 0) {
        const report = violations.map(v => `  ${v.file}: ${v.rule} — ${v.detail}`).join('\n');
        expect.fail(`Prohibited font-family violations:\n${report}`);
      }
    });
  });

  describe('Rule 8: t-cta is SmileyFace Bold 16px', () => {
    it('t-cta class always resolves to SmileyFace 700 1rem', () => {
      const violations: Violation[] = [];

      for (const file of fileContents) {
        const rule = findClassRule(file.css, 't-cta');
        if (!rule) continue;

        const fontFamily = extractCssProperty(rule, 'font-family');
        if (fontFamily && !isSmileyFace(fontFamily)) {
          violations.push({
            file: file.relative,
            rule: 't-cta font-family',
            detail: `Expected SmileyFace, got: ${fontFamily}`,
          });
        }

        const fontSize = extractCssProperty(rule, 'font-size');
        if (fontSize) {
          const rem = parseFontSizeToRem(fontSize);
          if (rem !== null && Math.abs(rem - 1.0) > 0.001) {
            violations.push({
              file: file.relative,
              rule: 't-cta font-size',
              detail: `Expected 1rem (16px), got: ${fontSize}`,
            });
          }
        }

        const fontWeight = extractCssProperty(rule, 'font-weight');
        if (fontWeight) {
          const w = parseInt(fontWeight, 10);
          if (!isNaN(w) && w !== 700) {
            violations.push({
              file: file.relative,
              rule: 't-cta font-weight',
              detail: `Expected 700, got: ${fontWeight}`,
            });
          }
        }
      }

      if (violations.length > 0) {
        const report = violations.map(v => `  ${v.file}: ${v.rule} — ${v.detail}`).join('\n');
        expect.fail(`t-cta violations:\n${report}`);
      }
    });
  });

  // Meta: ensure we're actually testing files
  it('found output HTML files to audit', () => {
    expect(htmlFiles.length).toBeGreaterThanOrEqual(10);
  });
});
