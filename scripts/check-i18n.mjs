#!/usr/bin/env node
/**
 * Post-build verification script for DE + EN parity in `dist/`.
 * Zero external dependencies (Node built-ins only).
 *
 * `/` and `/en/` sell different things, so they are not a pair: neither may carry hreflang.
 *
 * Checks every canonical DE <-> EN route pair:
 *   1. Both DE and EN HTML files exist in `dist/`.
 *   2. `<html lang="de">` on DE and `<html lang="en">` on EN.
 *   3. Reciprocal `<link rel="alternate" hreflang="de|en|x-default">` matching exact canonical URLs.
 *   4. Form parity: matching form names/ids/actions, input & textarea names (allowing EN's extra
 *      `sprache=en` hidden input and asserting EN submission forms include it), and `<select>` option values.
 *   5. No `<a href="...">` on an EN page points to a German path that has an EN counterpart.
 */
import fs from 'node:fs';
import path from 'node:path';

const SITE_ORIGIN = 'https://konforme-ki.de';

const ROUTE_PAIRS = [
  { de: '/deutschland-inferenz', en: '/en/germany-inference' },
  { de: '/preise', en: '/en/pricing' },
  { de: '/kontakt', en: '/en/contact' },
  { de: '/playground', en: '/en/playground' },
  { de: '/ki-check', en: '/en/ai-check' },
  { de: '/eu-ki-recht', en: '/en/eu-ai-law' },
  { de: '/unterlagen', en: '/en/documents' },
  { de: '/kasse', en: '/en/checkout' },
  { de: '/danke', en: '/en/thank-you' },
];

const DE_TO_EN = new Map(ROUTE_PAIRS.map((pair) => [normalizePath(pair.de), pair.en]));

const ALLOWED_DE_ONLY_EXACT = new Set([
  '/impressum',
  '/datenschutz',
  '/agb',
  '/rdg-hinweis',
  '/eu-ki-recht/pdf-quelle',
  '/ratgeber',
]);

const ALLOWED_DE_ONLY_PREFIXES = ['/unterlagen/', '/ratgeber/', '/downloads/'];

function normalizePath(p) {
  if (!p || p === '/') return '/';
  const stripped = p.replace(/\/+$/, '');
  return stripped === '' ? '/' : stripped;
}

function stripQueryAndHash(href) {
  const hashIdx = href.indexOf('#');
  const beforeHash = hashIdx === -1 ? href : href.slice(0, hashIdx);
  const queryIdx = beforeHash.indexOf('?');
  return queryIdx === -1 ? beforeHash : beforeHash.slice(0, queryIdx);
}

function routeToDistFile(distDir, routePath) {
  if (routePath === '/') return path.join(distDir, 'index.html');
  const trimmed = routePath.replace(/^\/|\/$/g, '');
  return path.join(distDir, trimmed, 'index.html');
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function parseAttrs(attrString) {
  const attrs = Object.create(null);
  const attrRe = /([a-zA-Z_:][a-zA-Z0-9_.:-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match;
  while ((match = attrRe.exec(attrString)) !== null) {
    const key = match[1].toLowerCase();
    const rawVal = match[2] ?? match[3] ?? match[4] ?? '';
    attrs[key] = decodeHtmlEntities(rawVal);
  }
  return attrs;
}

function stripNonMarkup(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
}

function getHtmlLang(html) {
  const match = /<html\b([^>]*)>/i.exec(html);
  if (!match) return null;
  const attrs = parseAttrs(match[1]);
  return attrs.lang ?? null;
}

function getAlternateLinks(cleanHtml) {
  const map = new Map();
  const linkRe = /<link\b([^>]*)>/gi;
  let match;
  while ((match = linkRe.exec(cleanHtml)) !== null) {
    const attrs = parseAttrs(match[1]);
    const relTokens = (attrs.rel ?? '').toLowerCase().split(/\s+/).filter(Boolean);
    if (!relTokens.includes('alternate') || !attrs.hreflang) continue;
    const key = attrs.hreflang.toLowerCase();
    const list = map.get(key) ?? [];
    list.push(attrs.href ?? '');
    map.set(key, list);
  }
  return map;
}

function extractForms(cleanHtml) {
  const forms = [];
  const formRe = /<form\b([^>]*)>([\s\S]*?)<\/form>/gi;
  let formMatch;
  while ((formMatch = formRe.exec(cleanHtml)) !== null) {
    const attrs = parseAttrs(formMatch[1]);
    const body = formMatch[2];

    const inputs = [];
    const inputRe = /<input\b([^>]*)>/gi;
    let inpMatch;
    while ((inpMatch = inputRe.exec(body)) !== null) {
      const inpAttrs = parseAttrs(inpMatch[1]);
      inputs.push({
        type: (inpAttrs.type ?? 'text').toLowerCase(),
        name: inpAttrs.name ?? null,
        value: inpAttrs.value ?? null,
      });
    }

    const textareas = [];
    const textareaRe = /<textarea\b([^>]*)>/gi;
    let taMatch;
    while ((taMatch = textareaRe.exec(body)) !== null) {
      const taAttrs = parseAttrs(taMatch[1]);
      textareas.push({ name: taAttrs.name ?? null });
    }

    const selects = [];
    const selectRe = /<select\b([^>]*)>([\s\S]*?)<\/select>/gi;
    let selMatch;
    while ((selMatch = selectRe.exec(body)) !== null) {
      const selAttrs = parseAttrs(selMatch[1]);
      const optionValues = [];
      const optRe = /<option\b([^>]*)>/gi;
      let optMatch;
      while ((optMatch = optRe.exec(selMatch[2])) !== null) {
        const optAttrs = parseAttrs(optMatch[1]);
        optionValues.push(optAttrs.value ?? '');
      }
      selects.push({
        name: selAttrs.name ?? null,
        optionValues,
      });
    }

    const formNameInput = inputs.find((inp) => inp.name === 'form');
    forms.push({
      id: attrs.id ?? null,
      name: attrs.name ?? null,
      action: attrs.action ?? null,
      method: (attrs.method ?? '').toLowerCase(),
      formHiddenName: formNameInput?.value ?? null,
      inputs,
      textareas,
      selects,
    });
  }
  return forms;
}

function extractAnchors(cleanHtml) {
  const anchors = [];
  const anchorRe = /<a\b([^>]*)>/gi;
  let match;
  while ((match = anchorRe.exec(cleanHtml)) !== null) {
    const attrs = parseAttrs(match[1]);
    anchors.push({
      href: attrs.href ?? null,
      hreflang: attrs.hreflang ? attrs.hreflang.toLowerCase() : null,
      hasDataLangSwitch: Object.hasOwn(attrs, 'data-lang-switch'),
    });
  }
  return anchors;
}

function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

function main() {
  const distDir = path.resolve(process.argv[2] ?? 'dist');
  if (!fs.existsSync(distDir) || !fs.statSync(distDir).isDirectory()) {
    console.error(`Error: dist directory not found at "${distDir}". Run "npm run build" first.`);
    process.exit(1);
  }

  const errors = [];
  const addError = (context, message) => {
    errors.push(`[${context}] ${message}`);
  };

  for (const pair of ROUTE_PAIRS) {
    const context = `${pair.de} <-> ${pair.en}`;
    const deFile = routeToDistFile(distDir, pair.de);
    const enFile = routeToDistFile(distDir, pair.en);

    const deExists = fs.existsSync(deFile);
    const enExists = fs.existsSync(enFile);
    if (!deExists) addError(context, `Missing DE HTML file: ${path.relative(process.cwd(), deFile)}`);
    if (!enExists) addError(context, `Missing EN HTML file: ${path.relative(process.cwd(), enFile)}`);
    if (!deExists || !enExists) continue;

    const deRaw = fs.readFileSync(deFile, 'utf8');
    const enRaw = fs.readFileSync(enFile, 'utf8');
    const deClean = stripNonMarkup(deRaw);
    const enClean = stripNonMarkup(enRaw);

    // 1. <html lang="...">
    const deLang = getHtmlLang(deClean);
    const enLang = getHtmlLang(enClean);
    if (deLang !== 'de') addError(pair.de, `Expected <html lang="de">, got ${JSON.stringify(deLang)}`);
    if (enLang !== 'en') addError(pair.en, `Expected <html lang="en">, got ${JSON.stringify(enLang)}`);

    // 2. Reciprocal hreflang links
    // Canonical URLs end in a slash; hreflang has to name exactly those.
    const canonical = (route) => new URL(route.replace(/\/?$/, '/'), SITE_ORIGIN).href;
    const expectedDeUrl = canonical(pair.de);
    const expectedEnUrl = canonical(pair.en);

    for (const [routePath, cleanHtml] of [
      [pair.de, deClean],
      [pair.en, enClean],
    ]) {
      const alternates = getAlternateLinks(cleanHtml);
      const deAlts = alternates.get('de') ?? [];
      const enAlts = alternates.get('en') ?? [];
      const xDefAlts = alternates.get('x-default') ?? [];

      if (deAlts.length !== 1 || deAlts[0] !== expectedDeUrl) {
        addError(routePath, `Expected exactly 1 alternate hreflang="de" with href="${expectedDeUrl}", got ${JSON.stringify(deAlts)}`);
      }
      if (enAlts.length !== 1 || enAlts[0] !== expectedEnUrl) {
        addError(routePath, `Expected exactly 1 alternate hreflang="en" with href="${expectedEnUrl}", got ${JSON.stringify(enAlts)}`);
      }
      if (xDefAlts.length !== 1 || xDefAlts[0] !== expectedDeUrl) {
        addError(routePath, `Expected exactly 1 alternate hreflang="x-default" with href="${expectedDeUrl}", got ${JSON.stringify(xDefAlts)}`);
      }
    }

    // 3. Form parity
    const deForms = extractForms(deClean);
    const enForms = extractForms(enClean);
    if (deForms.length !== enForms.length) {
      addError(context, `Form count mismatch: DE has ${deForms.length}, EN has ${enForms.length}`);
    } else {
      for (let i = 0; i < deForms.length; i += 1) {
        const df = deForms[i];
        const ef = enForms[i];
        const fLabel = df.formHiddenName ?? df.id ?? `#${i}`;

        if (df.formHiddenName !== ef.formHiddenName) {
          addError(context, `Form ${fLabel}: hidden name="form" mismatch (DE=${JSON.stringify(df.formHiddenName)}, EN=${JSON.stringify(ef.formHiddenName)})`);
        }
        if (df.id !== ef.id) {
          addError(context, `Form ${fLabel}: id mismatch (DE=${JSON.stringify(df.id)}, EN=${JSON.stringify(ef.id)})`);
        }
        if (df.action !== ef.action) {
          addError(context, `Form ${fLabel}: action mismatch (DE=${JSON.stringify(df.action)}, EN=${JSON.stringify(ef.action)})`);
        }
        if (df.name !== ef.name) {
          addError(context, `Form ${fLabel}: name attribute mismatch (DE=${JSON.stringify(df.name)}, EN=${JSON.stringify(ef.name)})`);
        }

        const isSubmissionForm = Boolean(df.action || df.method === 'post' || df.formHiddenName !== null);
        const deHasSprache = df.inputs.some((inp) => inp.name === 'sprache');
        const enSprache = ef.inputs.find((inp) => inp.name === 'sprache');

        if (deHasSprache) {
          addError(pair.de, `Form ${fLabel}: DE form must not include input[name="sprache"]`);
        }
        if (isSubmissionForm) {
          if (!enSprache || enSprache.type !== 'hidden' || enSprache.value !== 'en') {
            addError(pair.en, `Form ${fLabel}: EN submission form must include <input type="hidden" name="sprache" value="en">`);
          }
        }

        const deInputNames = df.inputs.filter((inp) => inp.name !== null).map((inp) => inp.name);
        const enInputNames = ef.inputs
          .filter((inp) => inp.name !== null && inp.name !== 'sprache')
          .map((inp) => inp.name);
        if (!arraysEqual(deInputNames, enInputNames)) {
          addError(context, `Form ${fLabel}: input name mismatch.\n  DE: ${JSON.stringify(deInputNames)}\n  EN: ${JSON.stringify(enInputNames)}`);
        }

        const deRadioValues = df.inputs
          .filter((inp) => inp.type === 'radio')
          .map((inp) => `${inp.name}=${inp.value}`);
        const enRadioValues = ef.inputs
          .filter((inp) => inp.type === 'radio')
          .map((inp) => `${inp.name}=${inp.value}`);
        if (!arraysEqual(deRadioValues, enRadioValues)) {
          addError(context, `Form ${fLabel}: radio value mismatch.\n  DE: ${JSON.stringify(deRadioValues)}\n  EN: ${JSON.stringify(enRadioValues)}`);
        }

        const deTextareaNames = df.textareas.map((t) => t.name);
        const enTextareaNames = ef.textareas.map((t) => t.name);
        if (!arraysEqual(deTextareaNames, enTextareaNames)) {
          addError(context, `Form ${fLabel}: textarea name mismatch (DE=${JSON.stringify(deTextareaNames)}, EN=${JSON.stringify(enTextareaNames)})`);
        }

        if (df.selects.length !== ef.selects.length) {
          addError(context, `Form ${fLabel}: <select> count mismatch (DE=${df.selects.length}, EN=${ef.selects.length})`);
        } else {
          for (let j = 0; j < df.selects.length; j += 1) {
            const ds = df.selects[j];
            const es = ef.selects[j];
            if (ds.name !== es.name) {
              addError(context, `Form ${fLabel}: <select> #${j} name mismatch (DE=${JSON.stringify(ds.name)}, EN=${JSON.stringify(es.name)})`);
            }
            if (!arraysEqual(ds.optionValues, es.optionValues)) {
              addError(context, `Form ${fLabel}: <select name="${ds.name}"> option values mismatch.\n  DE: ${JSON.stringify(ds.optionValues)}\n  EN: ${JSON.stringify(es.optionValues)}`);
            }
          }
        }
      }
    }

    // 4. EN links must not point to a German route that has an EN counterpart
    const enAnchors = extractAnchors(enClean);
    for (const anchor of enAnchors) {
      const href = anchor.href;
      if (!href || href.startsWith('#')) continue;
      if (/^(mailto:|tel:|javascript:|https?:\/\/)/i.test(href)) continue;

      const pathPart = stripQueryAndHash(href);
      if (!pathPart || !pathPart.startsWith('/')) continue;
      const normPath = normalizePath(pathPart);

      // Allow the DE language switcher link (marked with hreflang="de" or data-lang-switch)
      if (anchor.hreflang === 'de' || anchor.hasDataLangSwitch) {
        if (normPath !== normalizePath(pair.de)) {
          addError(pair.en, `DE language switcher link href="${href}" does not point to expected DE counterpart "${pair.de}"`);
        }
        continue;
      }

      if (DE_TO_EN.has(normPath)) {
        addError(
          pair.en,
          `Link <a href="${href}"> points to German path "${normPath}" which has EN counterpart "${DE_TO_EN.get(normPath)}"`,
        );
        continue;
      }

      const isEnRoute = normPath === '/en' || normPath.startsWith('/en/');
      const isAllowedDeOnly =
        ALLOWED_DE_ONLY_EXACT.has(normPath) ||
        ALLOWED_DE_ONLY_PREFIXES.some((prefix) => normPath.startsWith(prefix));

      if (!isEnRoute && !isAllowedDeOnly) {
        addError(
          pair.en,
          `Link <a href="${href}"> points to unexpected non-EN path "${normPath}"`,
        );
      }
    }
  }

  // The two home pages are not translations of each other.
  for (const route of ['/', '/en/', '/en/practices', '/en/law-firms', '/en/client-files']) {
    const file = routeToDistFile(distDir, route);
    if (!fs.existsSync(file)) {
      addError(route, 'Missing HTML file');
      continue;
    }
    const clean = stripNonMarkup(fs.readFileSync(file, 'utf8'));
    if (getAlternateLinks(clean).size > 0) addError(route, 'Must not declare hreflang alternates');
    if (!route.startsWith('/en/')) continue;
    for (const { href, hreflang } of extractAnchors(clean)) {
      if (!href?.startsWith('/') || hreflang === 'de') continue;
      const normPath = normalizePath(stripQueryAndHash(href));
      if (DE_TO_EN.has(normPath) || normPath === '/') addError(route, `Link "${href}" leads to a German page`);
    }
  }

  if (errors.length > 0) {
    console.error(`i18n check failed with ${errors.length} error(s):\n`);
    for (const err of errors) {
      console.error(`- ${err}`);
    }
    process.exit(1);
  }

  console.log(`i18n check passed: ${ROUTE_PAIRS.length} DE <-> EN route pairs verified in ${distDir}.`);
}

main();
