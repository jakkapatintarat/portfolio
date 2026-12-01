import type { ProjectPreviewKind } from '@/domain/entities/project';

interface ProjectPreviewArtProps {
  kind: ProjectPreviewKind;
  title: string;
}

/**
 * Bespoke minimalist SVG wireframe preview tailored to each project archetype.
 */
export function ProjectPreviewArt({ kind, title }: ProjectPreviewArtProps) {
  return (
    <div
      className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-950 p-3 dark:border-white/10 dark:bg-zinc-950"
      aria-label={`${title} architecture preview`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.16),transparent_55%)]" />

      {kind === 'dashboard' && (
        <svg viewBox="0 0 320 170" className="relative h-full w-full" aria-hidden="true">
          <rect x="6" y="6" width="308" height="158" rx="8" fill="#111114" stroke="#27272a" />
          <rect x="16" y="16" width="60" height="138" rx="5" fill="#18181b" />
          <rect x="24" y="26" width="44" height="6" rx="3" fill="#10b981" fillOpacity="0.8" />
          <rect x="24" y="42" width="36" height="4" rx="2" fill="#3f3f46" />
          <rect x="24" y="54" width="40" height="4" rx="2" fill="#3f3f46" />
          <rect x="24" y="66" width="30" height="4" rx="2" fill="#3f3f46" />

          <rect x="86" y="16" width="68" height="38" rx="5" fill="#18181b" stroke="#27272a" />
          <rect x="94" y="24" width="26" height="4" rx="2" fill="#52525b" />
          <rect x="94" y="34" width="42" height="10" rx="2" fill="#10b981" fillOpacity="0.85" />

          <rect x="162" y="16" width="68" height="38" rx="5" fill="#18181b" stroke="#27272a" />
          <rect x="170" y="24" width="32" height="4" rx="2" fill="#52525b" />
          <rect x="170" y="34" width="36" height="10" rx="2" fill="#e4e4e7" fillOpacity="0.85" />

          <rect x="238" y="16" width="66" height="38" rx="5" fill="#18181b" stroke="#27272a" />
          <rect x="246" y="24" width="24" height="4" rx="2" fill="#52525b" />
          <rect x="246" y="34" width="42" height="10" rx="2" fill="#38bdf8" fillOpacity="0.8" />

          <rect x="86" y="62" width="218" height="92" rx="5" fill="#18181b" stroke="#27272a" />
          <path
            d="M 98 134 C 122 132, 134 94, 158 102 C 180 110, 196 76, 222 86 C 246 95, 266 68, 292 74"
            fill="none"
            stroke="#10b981"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 98 140 C 125 138, 146 120, 174 124 C 204 128, 228 104, 292 108"
            fill="none"
            stroke="#38bdf8"
            strokeOpacity="0.55"
            strokeWidth="1.75"
            strokeDasharray="4 4"
          />
        </svg>
      )}

      {kind === 'architecture' && (
        <svg viewBox="0 0 320 170" className="relative h-full w-full" aria-hidden="true">
          <rect x="6" y="6" width="308" height="158" rx="8" fill="#111114" stroke="#27272a" />
          <rect x="24" y="65" width="58" height="40" rx="6" fill="#18181b" stroke="#3f3f46" />
          <rect x="34" y="77" width="38" height="5" rx="2.5" fill="#e4e4e7" />
          <rect x="34" y="88" width="28" height="4" rx="2" fill="#71717a" />

          <rect x="128" y="60" width="64" height="50" rx="6" fill="#18181b" stroke="#10b981" />
          <rect x="138" y="74" width="44" height="6" rx="3" fill="#10b981" />
          <rect x="138" y="86" width="36" height="4" rx="2" fill="#a1a1aa" />
          <rect x="138" y="95" width="26" height="4" rx="2" fill="#52525b" />

          <rect x="236" y="28" width="60" height="32" rx="6" fill="#18181b" stroke="#3f3f46" />
          <rect x="246" y="41" width="40" height="5" rx="2.5" fill="#38bdf8" />

          <rect x="236" y="70" width="60" height="32" rx="6" fill="#18181b" stroke="#3f3f46" />
          <rect x="246" y="83" width="38" height="5" rx="2.5" fill="#e4e4e7" />

          <rect x="236" y="112" width="60" height="32" rx="6" fill="#18181b" stroke="#3f3f46" />
          <rect x="246" y="125" width="34" height="5" rx="2.5" fill="#a78bfa" />

          <path d="M 82 85 L 128 85" stroke="#10b981" strokeWidth="2" />
          <path d="M 192 78 L 236 44" stroke="#38bdf8" strokeWidth="1.75" />
          <path d="M 192 85 L 236 86" stroke="#a1a1aa" strokeWidth="1.75" />
          <path d="M 192 92 L 236 128" stroke="#a78bfa" strokeWidth="1.75" />
        </svg>
      )}

      {kind === 'terminal' && (
        <svg viewBox="0 0 320 170" className="relative h-full w-full" aria-hidden="true">
          <rect x="6" y="6" width="308" height="158" rx="8" fill="#111114" stroke="#27272a" />
          <circle cx="22" cy="20" r="3.5" fill="#ef4444" fillOpacity="0.8" />
          <circle cx="34" cy="20" r="3.5" fill="#f59e0b" fillOpacity="0.8" />
          <circle cx="46" cy="20" r="3.5" fill="#10b981" fillOpacity="0.8" />
          <line x1="6" y1="32" x2="314" y2="32" stroke="#27272a" />

          <rect x="20" y="44" width="12" height="5" rx="2" fill="#10b981" />
          <rect x="38" y="44" width="136" height="5" rx="2" fill="#e4e4e7" />
          <rect x="20" y="60" width="96" height="4" rx="2" fill="#52525b" />
          <rect x="124" y="60" width="54" height="4" rx="2" fill="#10b981" fillOpacity="0.85" />
          <rect x="20" y="74" width="112" height="4" rx="2" fill="#52525b" />
          <rect x="140" y="74" width="44" height="4" rx="2" fill="#38bdf8" fillOpacity="0.85" />
          <rect x="20" y="88" width="84" height="4" rx="2" fill="#52525b" />
          <rect x="112" y="88" width="66" height="4" rx="2" fill="#10b981" fillOpacity="0.85" />

          <rect x="20" y="112" width="280" height="36" rx="5" fill="#18181b" stroke="#27272a" />
          <rect x="30" y="122" width="160" height="5" rx="2.5" fill="#10b981" />
          <rect x="30" y="133" width="110" height="4" rx="2" fill="#71717a" />
        </svg>
      )}

      {kind === 'commerce' && (
        <svg viewBox="0 0 320 170" className="relative h-full w-full" aria-hidden="true">
          <rect x="6" y="6" width="308" height="158" rx="8" fill="#111114" stroke="#27272a" />
          <rect x="20" y="20" width="90" height="130" rx="6" fill="#18181b" stroke="#27272a" />
          <rect x="30" y="32" width="50" height="6" rx="3" fill="#e4e4e7" />
          <rect x="30" y="46" width="70" height="22" rx="4" fill="#10b981" fillOpacity="0.2" stroke="#10b981" strokeOpacity="0.6" />
          <rect x="30" y="76" width="70" height="22" rx="4" fill="#27272a" />
          <rect x="30" y="106" width="70" height="22" rx="4" fill="#27272a" />

          <rect x="122" y="20" width="180" height="60" rx="6" fill="#18181b" stroke="#27272a" />
          <rect x="134" y="34" width="72" height="28" rx="4" fill="#10b981" />
          <rect x="216" y="34" width="74" height="28" rx="4" fill="#27272a" stroke="#3f3f46" />

          <rect x="122" y="90" width="86" height="60" rx="6" fill="#18181b" stroke="#27272a" />
          <rect x="134" y="104" width="60" height="6" rx="3" fill="#e4e4e7" />
          <rect x="134" y="118" width="44" height="5" rx="2.5" fill="#71717a" />
          <rect x="134" y="130" width="52" height="5" rx="2.5" fill="#38bdf8" />

          <rect x="216" y="90" width="86" height="60" rx="6" fill="#18181b" stroke="#27272a" />
          <circle cx="240" cy="120" r="14" fill="#10b981" fillOpacity="0.2" stroke="#10b981" />
          <rect x="262" y="112" width="28" height="5" rx="2.5" fill="#e4e4e7" />
          <rect x="262" y="123" width="22" height="4" rx="2" fill="#71717a" />
        </svg>
      )}

      {kind === 'ai-workflow' && (
        <svg viewBox="0 0 320 170" className="relative h-full w-full" aria-hidden="true">
          <rect x="6" y="6" width="308" height="158" rx="8" fill="#111114" stroke="#27272a" />
          <rect x="22" y="26" width="74" height="118" rx="6" fill="#18181b" stroke="#27272a" />
          <rect x="32" y="38" width="54" height="5" rx="2.5" fill="#e4e4e7" />
          <rect x="32" y="52" width="48" height="4" rx="2" fill="#52525b" />
          <rect x="32" y="62" width="52" height="4" rx="2" fill="#52525b" />
          <rect x="32" y="72" width="40" height="4" rx="2" fill="#52525b" />
          <rect x="32" y="90" width="54" height="38" rx="4" fill="#10b981" fillOpacity="0.16" stroke="#10b981" strokeOpacity="0.6" />

          <path d="M 96 85 L 128 85" stroke="#10b981" strokeWidth="2" strokeDasharray="3 3" />
          <rect x="128" y="48" width="72" height="74" rx="8" fill="#18181b" stroke="#10b981" />
          <circle cx="164" cy="76" r="12" fill="#10b981" fillOpacity="0.2" stroke="#10b981" />
          <rect x="142" y="98" width="44" height="5" rx="2.5" fill="#e4e4e7" />
          <rect x="148" y="108" width="32" height="4" rx="2" fill="#71717a" />

          <path d="M 200 85 L 228 85" stroke="#38bdf8" strokeWidth="2" />
          <rect x="228" y="32" width="70" height="48" rx="6" fill="#18181b" stroke="#27272a" />
          <rect x="238" y="44" width="48" height="5" rx="2.5" fill="#38bdf8" />
          <rect x="238" y="56" width="40" height="4" rx="2" fill="#71717a" />

          <rect x="228" y="90" width="70" height="48" rx="6" fill="#18181b" stroke="#27272a" />
          <rect x="238" y="102" width="46" height="5" rx="2.5" fill="#10b981" />
          <rect x="238" y="114" width="36" height="4" rx="2" fill="#71717a" />
        </svg>
      )}
    </div>
  );
}
