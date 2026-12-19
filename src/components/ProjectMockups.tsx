import { useState } from 'react';
import { CheckCircle2, Eye, Globe, Lock, MessageSquare, Terminal } from 'lucide-react';

function hexToRgb(hex: string) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function relativeLuminance(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(hexA: string, hexB: string) {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export function StoreloMockup() {
  const [tab, setTab] = useState<'storefront' | 'mcp' | 'ops'>('storefront');

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] px-4 py-2.5">
        <span className="truncate font-mono text-[11px] text-[var(--text-muted)]">
          storelo.com.ng · multi-tenant runtime
        </span>
        <div className="flex gap-1 text-[11px] font-medium">
          {(['storefront', 'mcp', 'ops'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-md px-2.5 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                tab === t
                  ? 'bg-[var(--text-heading)] text-[var(--bg-page)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
              }`}
            >
              {t === 'storefront' ? 'Commerce' : t === 'mcp' ? 'MCP OAuth 2.1' : 'Scale & CI'}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5">
        {tab === 'storefront' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 divide-x divide-[var(--border-hairline)] border-b border-[var(--border-hairline)] pb-4">
              <div className="pr-4">
                <p className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
                  Storefront Flow
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--text-heading)]">
                  Subdomain + Custom Domains
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Catalog, variants, wholesale pricing &amp; store credits
                </p>
              </div>
              <div className="pl-4">
                <p className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
                  Fulfillment &amp; Growth
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--text-heading)]">
                  CRM, Invoices &amp; Funnels
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Delivery zones, coupons, pixels &amp; Google Merchant feed
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-emerald-500/12 px-3.5 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="inline-flex items-center gap-2">
                <MessageSquare className="h-4 w-4 shrink-0" />
                <span>WhatsApp-first cart checkout · Order #STR-4821</span>
              </span>
              <span className="font-mono font-semibold">₦48,500</span>
            </div>
          </div>
        )}

        {tab === 'mcp' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-heading)]">
                <Lock className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                OAuth 2.1 Scoped Token · Idempotent
              </span>
              <span className="font-mono text-[11px] text-emerald-500">200 OK</span>
            </div>
            <pre className="max-w-full overflow-x-auto rounded-lg bg-[var(--bg-code)] p-3.5 font-mono text-[11px] leading-relaxed text-slate-200">
{`{
  "tool": "storelo.inventory.update",
  "auth": "Bearer oauth2.1_pkce_verified",
  "idempotency_key": "idem_9f8a21c4",
  "payload": { "sku": "ANK-DRS-M", "stock_delta": -3 },
  "audit_log": true
}`}
            </pre>
          </div>
        )}

        {tab === 'ops' && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 divide-x divide-[var(--border-hairline)] text-center">
              <div>
                <p className="font-display text-2xl font-bold text-[var(--text-heading)]">194</p>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">Commits</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[var(--text-heading)]">111</p>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">Migrations</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[var(--text-heading)]">163</p>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">Test Files</p>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-xs">
              <span className="text-[var(--text-muted)]">
                Billing plans · Webhooks · Admin CRM · Programmatic SEO
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-emerald-500">
                <CheckCircle2 className="h-3.5 w-3.5" /> CI Passing
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function PageDockMockup() {
  const [mode, setMode] = useState<'cli' | 'editor'>('cli');

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] px-4 py-2.5">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
          <Terminal className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
          pagedock.onrender.com · PHP 8.5 + SQLite
        </span>
        <div className="flex gap-1 text-[11px] font-medium">
          <button
            type="button"
            onClick={() => setMode('cli')}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              mode === 'cli'
                ? 'bg-[var(--text-heading)] text-[var(--bg-page)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
            }`}
          >
            CLI &amp; MCP
          </button>
          <button
            type="button"
            onClick={() => setMode('editor')}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              mode === 'editor'
                ? 'bg-[var(--text-heading)] text-[var(--bg-page)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
            }`}
          >
            Editor &amp; Forms
          </button>
        </div>
      </div>

      <div className="p-5">
        {mode === 'cli' ? (
          <pre className="max-w-full overflow-x-auto rounded-lg bg-[var(--bg-code)] p-3.5 font-mono text-[11px] leading-relaxed text-slate-200">
{`$ pagedock deploy ./landing.zip --form-capture
✓ Encrypted API key verified
✓ Extracted 14 assets to SQLite store
✓ Live: https://pagedock.onrender.com/p/launch
✓ MCP tool registered: pagedock.update_html`}
          </pre>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3 text-xs">
              <span className="font-semibold text-[var(--text-heading)]">
                In-Browser HTML Editor + AI Editing
              </span>
              <span className="font-mono text-[11px] text-emerald-500">SQLite Backed</span>
            </div>
            <p className="break-all font-mono text-[11px] text-[var(--text-muted)]">
              &lt;form action=&quot;/capture/lead-box&quot; method=&quot;POST&quot;&gt; · Form
              capture &amp; auth enabled
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

const TOKEN_PAIRS = [
  { name: 'Cobalt Ink', fg: '#FFFFFF', bg: '#0161EF', oklch: 'oklch(0.55 0.22 258)', lc: 'Lc 74' },
  { name: 'Obsidian', fg: '#F8FAFC', bg: '#07090F', oklch: 'oklch(0.14 0.02 260)', lc: 'Lc 104' },
  { name: 'Emerald', fg: '#052E16', bg: '#6EE7B7', oklch: 'oklch(0.84 0.14 162)', lc: 'Lc 82' },
  { name: 'Warm Paper', fg: '#111827', bg: '#F5F5F4', oklch: 'oklch(0.97 0.00 90)', lc: 'Lc 96' },
];

export function ContrastCraftMockup() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [cvd, setCvd] = useState<'none' | 'deuteranopia' | 'tritanopia'>('none');

  const pair = TOKEN_PAIRS[selectedIdx];
  const ratio = contrastRatio(pair.fg, pair.bg);
  const passesAA = ratio >= 4.5;
  const passesAAA = ratio >= 7.0;

  const filterStyle =
    cvd === 'deuteranopia'
      ? 'saturate(0.65) hue-rotate(-14deg)'
      : cvd === 'tritanopia'
        ? 'saturate(0.75) hue-rotate(28deg)'
        : 'none';

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] px-4 py-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
          <Eye className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
          WCAG 2.2 · APCA · OKLCH Workbench
        </span>
        <div className="flex flex-wrap gap-1">
          {(['none', 'deuteranopia', 'tritanopia'] as const).map((sim) => (
            <button
              key={sim}
              type="button"
              onClick={() => setCvd(sim)}
              className={`rounded-md px-2 py-0.5 text-[10px] font-medium capitalize transition-colors ${
                cvd === sim
                  ? 'bg-[var(--text-heading)] text-[var(--bg-page)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
              }`}
            >
              {sim === 'none' ? 'Normal' : sim}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div
          style={{ backgroundColor: pair.bg, color: pair.fg, filter: filterStyle }}
          className="rounded-lg border border-black/10 p-4 transition-all duration-200"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs opacity-85">{pair.oklch}</span>
            <div className="flex items-center gap-1.5 font-mono text-xs font-semibold">
              <span className="rounded bg-black/20 px-2 py-0.5 text-white">
                {ratio.toFixed(2)}:1
              </span>
              <span className="rounded bg-black/20 px-2 py-0.5 text-white">{pair.lc}</span>
            </div>
          </div>
          <p className="mt-2.5 font-display text-base font-semibold">
            Perceptual contrast &amp; fluid typography tokens.
          </p>
          <p className="mt-1 text-xs opacity-90">
            WCAG 2.2 {passesAA ? 'AA Pass' : 'AA Fail'} · {passesAAA ? 'AAA Pass' : 'AA Large'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {TOKEN_PAIRS.map((item, idx) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`inline-flex items-center gap-2 rounded-md border px-2.5 py-1 text-xs transition-colors ${
                selectedIdx === idx
                  ? 'border-[var(--accent-primary)] text-[var(--text-heading)]'
                  : 'border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-heading)]'
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full border border-black/20"
                style={{ backgroundColor: item.bg }}
              />
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const CIVIC_LANGS = [
  { lang: 'English', prompt: 'Locate your verified polling unit across 37 states & FCT.' },
  { lang: 'Yorùbá', prompt: 'Wá ibùdó ìdìbò rẹ ní gbogbo ìpínlẹ̀ mẹ́tàdínlógójì.' },
  { lang: 'Hausa', prompt: 'Nemo rumfar zaɓen ku a dukkan jihohi 37 da FCT.' },
  { lang: 'Igbo', prompt: 'Chọta ebe ịtụ vootu gị n’ime steeti 37 na FCT.' },
];

export function NaijaVoteMockup() {
  const [langIdx, setLangIdx] = useState(0);

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] px-4 py-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
          <Globe className="h-3.5 w-3.5 text-emerald-500" />
          National Civic Index
        </span>
        <div className="flex flex-wrap gap-1">
          {CIVIC_LANGS.map((item, i) => (
            <button
              key={item.lang}
              type="button"
              onClick={() => setLangIdx(i)}
              className={`rounded-md px-2 py-0.5 text-[10px] font-medium transition-colors ${
                langIdx === i
                  ? 'bg-emerald-600 text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
              }`}
            >
              {item.lang}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4 p-5">
        <p className="border-l-2 border-emerald-500 pl-3 text-sm font-medium text-[var(--text-heading)]">
          {CIVIC_LANGS[langIdx].prompt}
        </p>
        <div className="grid grid-cols-2 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)] pt-3 sm:grid-cols-4 sm:divide-y-0 sm:divide-x">
          {[
            { num: '37', label: 'States + FCT' },
            { num: '774', label: 'LGAs' },
            { num: '8,809', label: 'Wards' },
            { num: '176,846', label: 'Polling Units' },
          ].map((item) => (
            <div key={item.label} className="py-2 text-center sm:px-2">
              <p className="font-mono text-base font-bold text-[var(--text-heading)]">
                {item.num}
              </p>
              <p className="text-[11px] text-[var(--text-muted)]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
