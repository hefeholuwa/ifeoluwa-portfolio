import { useState } from 'react';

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

const CONTRAST_PRESETS = [
  { name: 'Ink / Paper', fg: '#111113', bg: '#fafaf9' },
  { name: 'Emerald / Cream', fg: '#065f46', bg: '#ecfdf5' },
  { name: 'Amber / Slate', fg: '#f59e0b', bg: '#0f172a' },
  { name: 'Muted / Light', fg: '#9ca3af', bg: '#ffffff' },
];

const MCP_TOOLS = [
  {
    name: 'catalog.list',
    scope: 'mcp:catalog.read',
    request: '{ "merchant_id": "m_89a1", "limit": 20 }',
    response: '200 OK · 20 SKUs · cursor: "next_40"',
  },
  {
    name: 'order.create',
    scope: 'mcp:orders.write',
    request: '{ "idempotency_key": "ord_91f", "channel": "whatsapp" }',
    response: '201 Created · #ORD-4821 · audit_log_id: "aud_72c"',
  },
  {
    name: 'stock.adjust',
    scope: 'mcp:inventory.write',
    request: '{ "sku": "ANK-04", "delta": -2 }',
    response: '200 OK · remaining: 14 · webhook_dispatched: true',
  },
];

export function Crafts() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [toolIdx, setToolIdx] = useState(0);

  const pair = CONTRAST_PRESETS[presetIdx];
  const ratio = contrastRatio(pair.fg, pair.bg);
  const passAA = ratio >= 4.5;
  const passAAA = ratio >= 7.0;

  const tool = MCP_TOOLS[toolIdx];

  return (
    <section id="crafts" className="border-t border-[var(--border-hairline)] py-10">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-editorial text-[28px] italic leading-none tracking-[-0.01em] text-[var(--text-heading)]">
          crafts.
        </h2>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          interactive specimens
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* ContrastCraft interactive probe */}
        <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
          <div className="min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-medium text-[var(--text-heading)]">
                ContrastCraft Probe
              </span>
              <span className="shrink-0 font-mono text-[11px] text-[var(--text-muted)]">
                WCAG 2.2
              </span>
            </div>

            <div
              className="mt-3 rounded-lg border border-[var(--border-hairline)] px-3.5 py-4 transition-colors"
              style={{ backgroundColor: pair.bg, color: pair.fg }}
            >
              <p className="text-[13px] font-medium">Readable interface copy</p>
              <p className="mt-0.5 font-mono text-[11px] opacity-85">
                {pair.fg} on {pair.bg}
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {CONTRAST_PRESETS.map((p, idx) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => setPresetIdx(idx)}
                  aria-label={`Select ${p.name} color pair`}
                  className={`h-5 w-5 rounded-full border transition-transform ${
                    presetIdx === idx
                      ? 'scale-110 border-[var(--text-heading)] ring-2 ring-[var(--border-strong)]'
                      : 'border-[var(--border-strong)] opacity-75 hover:opacity-100'
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${p.fg} 50%, ${p.bg} 50%)`,
                  }}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5 font-mono text-[11px]">
              <span className="font-medium text-[var(--text-heading)]">
                {ratio.toFixed(1)}:1
              </span>
              <span
                className={`rounded px-1.5 py-0.5 ${
                  passAA
                    ? 'bg-[var(--bg-surface)] text-[var(--status-live)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-muted)]'
                }`}
              >
                {passAAA ? 'AAA' : passAA ? 'AA' : 'Fail'}
              </span>
            </div>
          </div>
        </div>

        {/* Storelo MCP OAuth 2.1 inspector */}
        <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
          <div className="min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-medium text-[var(--text-heading)]">
                Storelo MCP Server
              </span>
              <span className="shrink-0 font-mono text-[11px] text-[var(--text-muted)]">
                OAuth 2.1
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-1">
              {MCP_TOOLS.map((item, idx) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setToolIdx(idx)}
                  className={`rounded-md px-2 py-1 font-mono text-[11px] transition-colors ${
                    toolIdx === idx
                      ? 'bg-[var(--bg-surface)] font-medium text-[var(--text-heading)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <div className="mt-2.5 min-w-0 space-y-1.5 overflow-x-auto rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-code)] p-3 font-mono text-[11px] leading-relaxed">
              <div className="text-[var(--text-muted)]">scope: {tool.scope}</div>
              <div className="break-all text-[var(--text-primary)]">{tool.request}</div>
              <div className="break-words text-[var(--status-live)]">{tool.response}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
