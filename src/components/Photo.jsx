import { useState } from 'react';

function LandmarkArtwork({ type = 'dome' }) {
  const s = { width: 140, height: 96, viewBox: '0 0 220 140', fill: 'none' };

  switch (type) {
    case 'dome':
      return (
        <svg {...s} aria-hidden="true">
          <path d="M18 118h184" stroke="#ffffffaa" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M36 118V92h148v26" fill="#ffffff1f" stroke="#fff" strokeWidth="2" />
          <path d="M74 92V70h72v22" fill="#ffffff2e" stroke="#fff" strokeWidth="2" />
          <path d="M84 70c0-26 52-26 52 0" fill="#d4a01755" stroke="#fff" strokeWidth="2.2" />
          <path d="M110 44V26M106 31h8" stroke="#d4a017" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="46" y="76" width="16" height="16" fill="#ffffff30" stroke="#fff" strokeWidth="1.6" />
          <path d="M46 76c0-10 16-10 16 0" fill="#d4a01744" stroke="#fff" strokeWidth="1.6" />
          <rect x="158" y="76" width="16" height="16" fill="#ffffff30" stroke="#fff" strokeWidth="1.6" />
          <path d="M158 76c0-10 16-10 16 0" fill="#d4a01744" stroke="#fff" strokeWidth="1.6" />
          <path d="M98 118V99a12 12 0 0 1 24 0v19" fill="#0a1c3d88" stroke="#d4a017" strokeWidth="1.8" />
        </svg>
      );
    case 'bridge':
      return (
        <svg {...s} aria-hidden="true">
          <path d="M10 108h200" stroke="#ffffffcc" strokeWidth="2.6" />
          <path d="M48 108V50M172 108V50" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M16 108L48 56c32 24 92 24 124 0l32 52" stroke="#d4a017" strokeWidth="2.6" fill="none" />
          <path d="M48 56l20 52M68 72l20 36M88 80l22 28M110 82l22 26M132 76l20 32M152 68l20 40" stroke="#ffffff99" strokeWidth="1.6" />
          <path d="M14 122c16-4 32 4 48 0s32 4 48 0 32 4 48 0 32 4 48 0" stroke="#ffffff77" strokeWidth="1.8" fill="none" />
        </svg>
      );
    case 'temple':
      return (
        <svg {...s} aria-hidden="true">
          <path d="M24 118h172" stroke="#ffffffbb" strokeWidth="2.4" />
          <path d="M46 118V82h128v36" fill="#ffffff20" stroke="#fff" strokeWidth="2" />
          <path d="M72 82V58h76v24" fill="#ffffff2b" stroke="#fff" strokeWidth="2" />
          <path d="M90 58L110 20l20 38Z" fill="#d4a01766" stroke="#fff" strokeWidth="2" />
          <path d="M54 82l12-26 12 26M142 82l12-26 12 26" fill="#d4a01744" stroke="#fff" strokeWidth="1.8" />
          <path d="M100 118v-18a10 10 0 0 1 20 0v18" fill="#0a1c3d88" stroke="#d4a017" strokeWidth="1.8" />
        </svg>
      );
    case 'museum':
      return (
        <svg {...s} aria-hidden="true">
          <path d="M22 118h176" stroke="#fff" strokeWidth="2.4" />
          <path d="M36 118V66h148v52" fill="#ffffff1f" stroke="#fff" strokeWidth="2" />
          <path d="M28 66L110 28l82 38Z" fill="#d4a01744" stroke="#fff" strokeWidth="2.2" />
          <path d="M56 66v52M78 66v52M100 66v52M120 66v52M142 66v52M164 66v52" stroke="#ffffffcc" strokeWidth="3" />
          <path d="M46 118h128" stroke="#d4a017" strokeWidth="2.2" />
        </svg>
      );
    case 'ghat':
      return (
        <svg {...s} aria-hidden="true">
          <path d="M14 114c22-4 44 4 66 0s44 4 66 0 44 4 60 0" stroke="#ffffffaa" strokeWidth="2" fill="none" />
          <path d="M62 98V52h96v46" fill="#ffffff20" stroke="#fff" strokeWidth="2" />
          <path d="M54 52h112v-10H54Z" fill="#d4a01755" stroke="#fff" strokeWidth="2" />
          <path d="M74 52v46M98 52v46M122 52v46M146 52v46" stroke="#fff" strokeWidth="3" />
          <path d="M168 38c-14 26-26 42-46 56" stroke="#d4a017" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M34 102h152M42 108h136" stroke="#ffffffcc" strokeWidth="2" />
        </svg>
      );
    case 'math':
      return (
        <svg {...s} aria-hidden="true">
          <path d="M18 118h184" stroke="#fff" strokeWidth="2.4" />
          <path d="M40 118V76h140v42" fill="#ffffff22" stroke="#fff" strokeWidth="2" />
          <path d="M84 76c0-28 52-28 52 0" fill="#d4a01755" stroke="#fff" strokeWidth="2.2" />
          <path d="M48 76V56l12-16 12 16v20M148 76V56l12-16 12 16v20" fill="#ffffff2c" stroke="#fff" strokeWidth="1.8" />
          <path d="M110 48V24" stroke="#d4a017" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="110" cy="24" r="4" fill="#d4a017" />
        </svg>
      );
    case 'books':
      return (
        <svg {...s} aria-hidden="true">
          <rect x="40" y="34" width="22" height="82" rx="3" fill="#ffffff2b" stroke="#fff" strokeWidth="2" />
          <rect x="66" y="46" width="20" height="70" rx="3" fill="#d4a01755" stroke="#fff" strokeWidth="2" />
          <rect x="92" y="30" width="24" height="86" rx="3" fill="#ffffff24" stroke="#fff" strokeWidth="2" />
          <path d="M122 116l18-76 22 6-18 70Z" fill="#d4a01744" stroke="#fff" strokeWidth="2" />
          <path d="M26 116h168" stroke="#d4a017" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'street':
      return (
        <svg {...s} aria-hidden="true">
          <path d="M16 118h188" stroke="#fff" strokeWidth="2.4" />
          <path d="M36 118V46h42v72M84 118V62h52v56M142 118V38h44v80" fill="#ffffff22" stroke="#fff" strokeWidth="2" />
          <circle cx="57" cy="64" r="4" fill="#d4a017" />
          <circle cx="57" cy="84" r="4" fill="#d4a017" />
          <circle cx="110" cy="80" r="4" fill="#d4a017" />
          <circle cx="164" cy="58" r="4" fill="#d4a017" />
          <circle cx="164" cy="78" r="4" fill="#d4a017" />
          <path d="M22 44c34 18 74 18 106 0s52 14 70 6" stroke="#d4a017" strokeWidth="2" strokeDasharray="3 4" fill="none" />
        </svg>
      );
    case 'cathedral':
      return (
        <svg {...s} aria-hidden="true">
          <path d="M24 118h172" stroke="#fff" strokeWidth="2.4" />
          <path d="M62 118V74l48-24 48 24v44" fill="#ffffff22" stroke="#fff" strokeWidth="2" />
          <path d="M98 62V36l12-20 12 20v26" fill="#d4a01755" stroke="#fff" strokeWidth="2" />
          <path d="M110 10v14M104 16h12" stroke="#d4a017" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="110" cy="80" r="10" fill="#d4a01766" stroke="#fff" strokeWidth="1.8" />
          <path d="M98 118V98a12 12 0 0 1 24 0v20" fill="#0a1c3d88" stroke="#fff" strokeWidth="1.8" />
        </svg>
      );
    case 'park':
    case 'lake':
      return (
        <svg {...s} aria-hidden="true">
          <circle cx="162" cy="36" r="14" fill="#d4a01788" />
          <path d="M20 96c24-22 58-22 86-4s56 14 94-10v36H20Z" fill="#ffffff20" stroke="#fff" strokeWidth="2" />
          <path d="M18 114c24-6 48 6 72 0s48 6 72 0 36 4 42 2" stroke="#d4a017" strokeWidth="2.2" fill="none" />
          <path d="M62 96V70M52 74c0-14 20-14 20 0Z" fill="#d4a01744" stroke="#fff" strokeWidth="1.8" />
          <path d="M138 92V68M128 72c0-14 20-14 20 0Z" fill="#ffffff33" stroke="#fff" strokeWidth="1.8" />
        </svg>
      );
    case 'art':
    default:
      return (
        <svg {...s} aria-hidden="true">
          <circle cx="110" cy="64" r="32" fill="#d4a01744" stroke="#fff" strokeWidth="2" />
          <circle cx="110" cy="64" r="18" fill="#ffffff22" stroke="#d4a017" strokeWidth="2" />
          <path d="M110 22v10M110 96v10M68 64h10M142 64h10M80 34l7 7M133 87l7 7M140 34l-7 7M87 87l-7 7" stroke="#d4a017" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M40 118h140" stroke="#fff" strokeWidth="2.4" />
        </svg>
      );
  }
}

export function Photo({ place, src, credit, label, big = false, badge = '', variant = 0 }) {
  const [imgFailed, setImgFailed] = useState(false);

  const shifts = [
    `linear-gradient(135deg, ${place.theme.from}, ${place.theme.via} 68%, ${place.theme.to})`,
    `linear-gradient(160deg, ${place.theme.via}, ${place.theme.from} 58%, ${place.theme.to})`,
    `linear-gradient(120deg, #06142e, ${place.theme.from} 40%, ${place.theme.to})`,
  ];

  const gradient = shifts[variant % shifts.length];

  return (
    <div className={`photo${big ? ' big' : ''}`}>
      {badge && <span className="photo-badge">{badge}</span>}
      {src && !imgFailed ? (
        <img src={src} alt={label || place.name} onError={() => setImgFailed(true)} />
      ) : (
        <div className="fallback" style={{ background: gradient }}>
          <LandmarkArtwork type={place.art} />
          <span className="art-label">{label || place.name}</span>
        </div>
      )}
      {(credit || place.credit) && <span className="credit">{credit || place.credit}</span>}
    </div>
  );
}
