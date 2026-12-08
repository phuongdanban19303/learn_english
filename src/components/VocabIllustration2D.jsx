import React from 'react';

function renderScene(vocabId) {
  switch (vocabId) {
    // 1. get divorced — broken heart & two rings parting gently
    case 'u7v_1':
      return (
        <>
          <circle cx="120" cy="52" r="36" fill="#3f272a" opacity="0.7" />
          <path d="M114 34 C104 24 86 30 88 46 C90 60 112 72 114 74 L110 58 L116 48 Z" fill="#c26a6d" />
          <path d="M126 34 C136 24 154 30 152 46 C150 60 128 72 126 74 L130 58 L124 48 Z" fill="#dfa092" />
          <circle cx="64" cy="58" r="11" fill="none" stroke="#d0a45c" strokeWidth="3.5" />
          <circle cx="176" cy="58" r="11" fill="none" stroke="#d0a45c" strokeWidth="3.5" />
          <path d="M78 58 L84 58 M156 58 L162 58" stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />
        </>
      );

    // 2. get support — supportive hands holding a glowing heart/star
    case 'u7v_2':
      return (
        <>
          <circle cx="120" cy="48" r="34" fill="#253c34" opacity="0.8" />
          <circle cx="120" cy="42" r="16" fill="#d0a45c" opacity="0.25" />
          <path d="M120 55 C120 55 104 45 104 36 C104 31 108 27 113 27 C116 27 119 29 120 32 C121 29 124 27 127 27 C132 27 136 31 136 36 C136 45 120 55 120 55 Z" fill="#68a381" />
          <path d="M74 68 Q94 58 112 68 L112 76 Q92 78 72 74 Z" fill="#8abfd1" />
          <path d="M166 68 Q146 58 128 68 L128 76 Q148 78 168 74 Z" fill="#8abfd1" />
          <circle cx="120" cy="20" r="2.5" fill="#f3dfb8" />
          <circle cx="96" cy="28" r="2" fill="#a3cfb6" />
          <circle cx="144" cy="28" r="2" fill="#a3cfb6" />
        </>
      );

    // 3. get an offer — official envelope with approved check badge
    case 'u7v_3':
      return (
        <>
          <circle cx="120" cy="52" r="36" fill="#2b404c" opacity="0.75" />
          <rect x="78" y="34" width="84" height="50" rx="8" fill="#33404e" stroke="#6ba6b8" strokeWidth="2.5" />
          <path d="M80 37 L120 62 L160 37" fill="none" stroke="#8abfd1" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="92" y="20" width="56" height="30" rx="4" fill="#e5e9f0" />
          <line x1="100" y1="29" x2="132" y2="29" stroke="#4c8fa8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="100" y1="36" x2="124" y2="36" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="158" cy="34" r="13" fill="#68a381" stroke="#222a33" strokeWidth="3" />
          <path d="M153 34 L157 38 L164 30" fill="none" stroke="#eef4f7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    // 4. get paid — wallet & golden salary coins + banknote
    case 'u7v_4':
      return (
        <>
          <circle cx="120" cy="52" r="36" fill="#3b3324" opacity="0.7" />
          <rect x="82" y="36" width="66" height="42" rx="8" fill="#4c8fa8" stroke="#8abfd1" strokeWidth="2" />
          <rect x="92" y="26" width="44" height="16" rx="3" fill="#68a381" stroke="#a3cfb6" strokeWidth="1.5" />
          <rect x="128" y="49" width="24" height="16" rx="5" fill="#2b404c" stroke="#8abfd1" strokeWidth="2" />
          <circle cx="136" cy="57" r="3" fill="#f3dfb8" />
          <circle cx="164" cy="40" r="11" fill="#d0a45c" stroke="#f3dfb8" strokeWidth="2" />
          <text x="164" y="44" textAnchor="middle" fill="#222a33" fontSize="11" fontWeight="bold">$</text>
          <circle cx="176" cy="60" r="9" fill="#d0a45c" stroke="#f3dfb8" strokeWidth="1.8" />
          <text x="176" y="63.5" textAnchor="middle" fill="#222a33" fontSize="9.5" fontWeight="bold">$</text>
        </>
      );

    // 5. get on well with — two friendly people smiling with harmony heart
    case 'u7v_5':
      return (
        <>
          <circle cx="120" cy="52" r="36" fill="#253c34" opacity="0.7" />
          <circle cx="88" cy="44" r="13" fill="#8abfd1" />
          <path d="M68 78 C68 63 108 63 108 78 Z" fill="#4c8fa8" />
          <circle cx="152" cy="44" r="13" fill="#dfa092" />
          <path d="M132 78 C132 63 172 63 172 78 Z" fill="#99503b" />
          <path d="M120 44 C120 44 109 36 109 30 C109 26 112 23 115.5 23 C117.8 23 119.4 24.5 120 26.5 C120.6 24.5 122.2 23 124.5 23 C128 23 131 26 131 30 C131 36 120 44 120 44 Z" fill="#68a381" />
        </>
      );

    // 6. get in touch with — smartphone & connected chat bubbles
    case 'u7v_6':
      return (
        <>
          <circle cx="120" cy="52" r="36" fill="#2b404c" opacity="0.75" />
          <rect x="98" y="20" width="44" height="68" rx="9" fill="#33404e" stroke="#8abfd1" strokeWidth="2.5" />
          <rect x="104" y="28" width="32" height="46" rx="4" fill="#1e242b" />
          <circle cx="120" cy="81" r="2.5" fill="#8abfd1" />
          <rect x="64" y="30" width="38" height="20" rx="8" fill="#4c8fa8" />
          <circle cx="75" cy="40" r="2.2" fill="#eef4f7" />
          <circle cx="83" cy="40" r="2.2" fill="#eef4f7" />
          <circle cx="91" cy="40" r="2.2" fill="#eef4f7" />
          <rect x="138" y="50" width="38" height="20" rx="8" fill="#68a381" />
          <line x1="146" y1="58" x2="168" y2="58" stroke="#eef4f7" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="146" y1="63" x2="160" y2="63" stroke="#c8e6d5" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    // 7. get to know — greeting speech & spark between two newcomers
    case 'u7v_7':
      return (
        <>
          <circle cx="120" cy="52" r="36" fill="#2e2e42" opacity="0.75" />
          <circle cx="84" cy="48" r="12" fill="#c3c0e8" />
          <path d="M66 80 C66 66 102 66 102 80 Z" fill="#6c6996" />
          <circle cx="156" cy="48" r="12" fill="#8abfd1" />
          <path d="M138 80 C138 66 174 66 174 80 Z" fill="#4c8fa8" />
          <rect x="98" y="20" width="44" height="20" rx="10" fill="#d0a45c" />
          <text x="120" y="33.5" textAnchor="middle" fill="#222a33" fontSize="10" fontWeight="800">HI!</text>
          <path d="M108 66 L132 66" stroke="#f3dfb8" strokeWidth="3" strokeLinecap="round" />
        </>
      );

    // 8. get engaged / get married — diamond engagement ring & twin wedding bands
    case 'u7v_8':
      return (
        <>
          <circle cx="120" cy="52" r="36" fill="#3b3324" opacity="0.7" />
          <circle cx="106" cy="60" r="18" fill="none" stroke="#d0a45c" strokeWidth="4.5" />
          <circle cx="136" cy="60" r="18" fill="none" stroke="#f3dfb8" strokeWidth="4.5" />
          <polygon points="106,24 116,34 106,42 96,34" fill="#8abfd1" stroke="#eef4f7" strokeWidth="1.5" />
          <path d="M106 16 L106 20 M90 24 L94 27 M122 24 L118 27" stroke="#f3dfb8" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    // 9. keep in shape / get fit — 2D dumbbell & energy motion lines
    case 'u7v_9':
      return (
        <>
          <circle cx="120" cy="52" r="36" fill="#253c34" opacity="0.8" />
          <rect x="86" y="47" width="68" height="10" rx="5" fill="#94a3b8" />
          <rect x="74" y="32" width="14" height="40" rx="5" fill="#68a381" stroke="#c8e6d5" strokeWidth="1.8" />
          <rect x="64" y="38" width="10" height="28" rx="4" fill="#4c7f65" />
          <rect x="152" y="32" width="14" height="40" rx="5" fill="#68a381" stroke="#c8e6d5" strokeWidth="1.8" />
          <rect x="166" y="38" width="10" height="28" rx="4" fill="#4c7f65" />
          <path d="M112 24 L120 18 L128 24" fill="none" stroke="#f3dfb8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    // 10. have a healthy diet — fresh salad bowl with greens, tomato & carrot
    case 'u7v_10':
      return (
        <>
          <circle cx="120" cy="52" r="36" fill="#253c34" opacity="0.75" />
          <circle cx="102" cy="46" r="14" fill="#68a381" />
          <circle cx="122" cy="40" r="15" fill="#4c7f65" />
          <circle cx="140" cy="46" r="13" fill="#68a381" />
          <circle cx="110" cy="44" r="7" fill="#c26a6d" />
          <circle cx="132" cy="46" r="6" fill="#d0a45c" />
          <path d="M78 52 L162 52 C158 74 142 82 120 82 C98 82 82 74 78 52 Z" fill="#4c8fa8" stroke="#8abfd1" strokeWidth="2" />
          <line x1="94" y1="62" x2="146" y2="62" stroke="#a9d3e0" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    // 11. suffer from stress / heart disease — ECG heartbeat line & storm cloud
    case 'u7v_11':
      return (
        <>
          <circle cx="120" cy="52" r="36" fill="#3f272a" opacity="0.75" />
          <path d="M120 76 C120 76 86 56 86 38 C86 28 94 22 103 22 C110 22 116 26 120 32 C124 26 130 22 137 22 C146 22 154 28 154 38 C154 56 120 76 120 76 Z" fill="#8f4c50" stroke="#dfa092" strokeWidth="2" />
          <path d="M76 50 L102 50 L110 36 L118 62 L128 42 L134 50 L164 50" fill="none" stroke="#f3dfb8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    // 12. allergic to — peanut/food inside caution circle
    case 'u7v_12':
      return (
        <>
          <circle cx="120" cy="52" r="36" fill="#3f272a" opacity="0.75" />
          <ellipse cx="114" cy="46" rx="10" ry="12" fill="#d0a45c" transform="rotate(-20 114 46)" />
          <ellipse cx="126" cy="58" rx="10" ry="12" fill="#b8843f" transform="rotate(-20 126 58)" />
          <circle cx="120" cy="52" r="28" fill="none" stroke="#c26a6d" strokeWidth="4.5" />
          <line x1="100" y1="32" x2="140" y2="72" stroke="#c26a6d" strokeWidth="4.5" strokeLinecap="round" />
        </>
      );

    // 13. lack of sleep / Vitamin D — crescent moon (sleep) & bright sun (Vitamin D)
    case 'u7v_13':
      return (
        <>
          <circle cx="120" cy="52" r="36" fill="#2b404c" opacity="0.75" />
          <path d="M98 30 A20 20 0 1 0 112 68 A16 16 0 1 1 98 30 Z" fill="#8abfd1" />
          <text x="108" y="34" fill="#c8e4ee" fontSize="11" fontWeight="800">Z</text>
          <text x="116" y="26" fill="#a9d3e0" fontSize="9" fontWeight="800">z</text>
          <circle cx="152" cy="56" r="14" fill="#d0a45c" />
          <path d="M152 34 L152 38 M152 74 L152 78 M130 56 L134 56 M170 56 L174 56 M137 41 L140 44 M164 68 L167 71 M167 41 L164 44 M140 68 L137 71" stroke="#f3dfb8" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );

    // 14. put on weight / lose weight — bathroom scale with up/down arrows
    case 'u7v_14':
      return (
        <>
          <circle cx="120" cy="52" r="36" fill="#2b404c" opacity="0.7" />
          <rect x="86" y="24" width="68" height="58" rx="12" fill="#33404e" stroke="#6ba6b8" strokeWidth="2.5" />
          <path d="M100 44 A20 14 0 0 1 140 44 Z" fill="#1e242b" stroke="#8abfd1" strokeWidth="2" />
          <line x1="120" y1="43" x2="128" y2="33" stroke="#d0a45c" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M66 64 L66 40 M60 46 L66 40 L72 46" fill="none" stroke="#c26a6d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M174 40 L174 64 M168 58 L174 64 L180 58" fill="none" stroke="#68a381" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    // 15. get a prescription / take pills — Rx notepad & two-tone capsule pill
    case 'u7v_15':
      return (
        <>
          <circle cx="120" cy="52" r="36" fill="#2b404c" opacity="0.75" />
          <rect x="80" y="20" width="52" height="64" rx="7" fill="#e5e9f0" stroke="#8abfd1" strokeWidth="2" />
          <text x="92" y="42" fill="#2d5868" fontSize="15" fontWeight="900">Rx</text>
          <line x1="90" y1="54" x2="122" y2="54" stroke="#6ba6b8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="90" y1="64" x2="116" y2="64" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
          <g transform="rotate(-35 152 62)">
            <rect x="132" y="52" width="40" height="18" rx="9" fill="#c26a6d" />
            <path d="M152 52 L163 52 A9 9 0 0 1 163 70 L152 70 Z" fill="#f3dfb8" />
          </g>
        </>
      );

    // 16. a rash / a temperature / the flu — fever thermometer & red rash dots
    case 'u7v_16':
      return (
        <>
          <circle cx="120" cy="52" r="36" fill="#3f272a" opacity="0.75" />
          <rect x="108" y="18" width="14" height="50" rx="7" fill="#33404e" stroke="#8abfd1" strokeWidth="2" />
          <circle cx="115" cy="70" r="11" fill="#c26a6d" stroke="#8abfd1" strokeWidth="2" />
          <rect x="112" y="34" width="6" height="34" rx="3" fill="#c26a6d" />
          <line x1="126" y1="28" x2="132" y2="28" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
          <line x1="126" y1="38" x2="134" y2="38" stroke="#dfa092" strokeWidth="2" strokeLinecap="round" />
          <line x1="126" y1="48" x2="132" y2="48" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="152" cy="40" r="4" fill="#dfa092" />
          <circle cx="162" cy="50" r="3" fill="#c26a6d" />
          <circle cx="150" cy="58" r="3.5" fill="#dfa092" />
        </>
      );

    default:
      return (
        <>
          <circle cx="120" cy="52" r="32" fill="#2b404c" opacity="0.8" />
          <rect x="92" y="30" width="56" height="44" rx="8" fill="#33404e" stroke="#8abfd1" strokeWidth="2.5" />
          <line x1="104" y1="46" x2="136" y2="46" stroke="#8abfd1" strokeWidth="3" strokeLinecap="round" />
          <line x1="104" y1="58" x2="128" y2="58" stroke="#68a381" strokeWidth="3" strokeLinecap="round" />
        </>
      );
  }
}

export function VocabIllustration2D({ vocabId, label }) {
  const safeId = typeof vocabId === 'string' ? vocabId.trim() : '';
  const safeLabel = typeof label === 'string' && label.trim().length > 0 ? label : 'Vocabulary illustration';

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #222a33 0%, #26323e 100%)',
        border: '1px solid #3a4654',
        borderRadius: '10px',
        marginBottom: '10px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '98px'
      }}
    >
      <svg
        viewBox="0 0 240 104"
        width="100%"
        height="98"
        role="img"
        aria-label={safeLabel}
        style={{ display: 'block', maxWidth: '240px' }}
      >
        {renderScene(safeId)}
      </svg>
    </div>
  );
}
