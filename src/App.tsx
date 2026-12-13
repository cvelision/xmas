/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CathouseHeader } from './components/CathouseHeader';
import { SnowEffect } from './components/SnowEffect';
import { TreeDecorations, DecorationItem } from './components/TreeDecorations';
import { useState, useRef, useEffect } from 'react';

export default function App() {
  const [decorations, setDecorations] = useState<DecorationItem[]>(() => {
    const saved = localStorage.getItem('tree_decorations');
    return saved ? JSON.parse(saved) : [];
  });
  const [activeId, setActiveId] = useState<string | null>(null);
  const treeRef = useRef<HTMLDivElement>(null);
  const draggingItemRef = useRef<string | null>(null);

  useEffect(() => {
    localStorage.setItem('tree_decorations', JSON.stringify(decorations));
  }, [decorations]);

  const handlePointerDown = (e: React.PointerEvent, id: string) => {
    e.stopPropagation();
    draggingItemRef.current = id;
    setActiveId(id);
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {}
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingItemRef.current || !treeRef.current) return;
    const rect = treeRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setDecorations((prev) =>
      prev.map((item) =>
        item.id === draggingItemRef.current
          ? { ...item, x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) }
          : item
      )
    );
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (draggingItemRef.current) {
      draggingItemRef.current = null;
      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {}
    }
  };

  const renderShapeSvg = (shape: string, color: string) => {
    switch (shape) {
      case 'bauble':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-md">
            <path d="M14 2h4v4h-4z" fill="#d4b483" />
            <circle cx="16" cy="18" r="12" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M16 8c4 0 7 3 7 7s-3 7-7 7-7-3-7-7 3-7 7-7z" fill="none" stroke="#d4b483" strokeWidth="1" opacity="0.7" />
            <circle cx="12" cy="14" r="2.5" fill="white" opacity="0.6" />
          </svg>
        );
      case 'star':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-md">
            <polygon points="16 2 19.5 10.5 29 11.5 22 18 24 27.5 16 23 8 27.5 10 18 3 11.5 12.5 10.5 16 2" fill={color} stroke="#332211" strokeWidth="1" />
            <circle cx="16" cy="16" r="3" fill="#d4b483" />
          </svg>
        );
      case 'bell':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-md">
            <path d="M16 3c-4 0-7 4-7 9v8l-3 4v2h20v-2l-3-4v-8c0-5-3-9-7-9z M16 28a3 3 0 0 0 3-3h-6a3 3 0 0 0 3 3z" fill={color} stroke="#332211" strokeWidth="1" />
            <circle cx="16" cy="25" r="2" fill="#d4b483" />
          </svg>
        );
      case 'candy':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-md">
            <path d="M10 4c-3 3-3 9 0 12l10 10c3 3 9 3 12 0s3-9 0-12L22 4z" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M14 9l9 9 M11 12l9 9" stroke="#ffffff" strokeWidth="2.5" opacity="0.7" />
          </svg>
        );
      case 'bow':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-md">
            <path d="M16 16l-9-7c-3-2-4 2-2 4s4 4 7 3l4 0z M16 16l9-7c3-2 4 2 2 4s-4 4-7 3l-4 0z" fill={color} stroke="#332211" strokeWidth="1" />
            <circle cx="16" cy="16" r="3.5" fill="#d4b483" />
            <path d="M14 19l-3 9 M18 19l3 9" stroke={color} strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
      case 'globe_stripes':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-md">
            <path d="M14 2h4v4h-4z" fill="#d4b483" />
            <circle cx="16" cy="18" r="12" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M6 14h20 M6 22h20" stroke="#ffffff" strokeWidth="2" opacity="0.8" />
          </svg>
        );
      case 'globe_stars':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-md">
            <path d="M14 2h4v4h-4z" fill="#d4b483" />
            <circle cx="16" cy="18" r="12" fill={color} stroke="#332211" strokeWidth="1" />
            <polygon points="16 10 17 13 20 14 17 15 16 18 15 15 12 14 15 13 16 10" fill="#ffffff" opacity="0.9" />
            <polygon points="10 20 10.5 21 12 21.5 10.5 22 10 23 9.5 22 8 21.5 9.5 21 10 20" fill="#ffffff" opacity="0.9" />
          </svg>
        );
      case 'globe_snow':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-md">
            <path d="M14 2h4v4h-4z" fill="#d4b483" />
            <circle cx="16" cy="18" r="12" fill={color} stroke="#332211" strokeWidth="1" />
            <circle cx="12" cy="15" r="1.5" fill="#ffffff" />
            <circle cx="20" cy="14" r="1.8" fill="#ffffff" />
            <circle cx="16" cy="22" r="1.5" fill="#ffffff" />
          </svg>
        );
      case 'globe_chevron':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-md">
            <path d="M14 2h4v4h-4z" fill="#d4b483" />
            <circle cx="16" cy="18" r="12" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M8 13l8 5 8-5 M8 19l8 5 8-5" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.8" />
          </svg>
        );
      case 'cherry':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-md">
            <path d="M16 5c4 0 8 4 8 7s-4 4-8 6" fill="none" stroke="#553311" strokeWidth="2" />
            <circle cx="10" cy="22" r="7" fill={color} stroke="#332211" strokeWidth="1" />
            <circle cx="22" cy="22" r="7" fill={color} stroke="#332211" strokeWidth="1" />
          </svg>
        );
      case 'stocking':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-md">
            <path d="M10 4h12v6H10z M10 10h12v10c0 4-3 7-7 7s-7-3-7-7V10h2z" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M10 4h12v4H10z" fill="#f4f4f4" />
          </svg>
        );
      case 'candle':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-md">
            <rect x="10" y="10" width="12" height="18" rx="2" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M16 10V6" stroke="#332211" strokeWidth="1.5" />
            <ellipse cx="16" cy="5" rx="3" ry="4" fill="#ffaa00" />
          </svg>
        );
      case 'holly':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-md">
            <path d="M16 3c4 4 7 10 3 16-4 6-11 6-14 2-2-4 1-11 11-18z" fill={color} stroke="#332211" strokeWidth="1" />
            <circle cx="16" cy="20" r="4" fill="#8c3b3b" />
          </svg>
        );
      case 'gingerbread':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-md">
            <circle cx="16" cy="6" r="4" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M10 10h12l3 8-4 2v8h-3v-6h-2v6h-3v-8l-4-2z" fill={color} stroke="#332211" strokeWidth="1" />
          </svg>
        );
      case 'gift':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-md">
            <rect x="6" y="10" width="20" height="18" rx="2" fill={color} stroke="#332211" strokeWidth="1" />
            <rect x="4" y="7" width="24" height="4" rx="1" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M16 7v21 M6 19h20" stroke="#d4b483" strokeWidth="2" />
          </svg>
        );
      case 'nutcracker':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-md">
            <rect x="12" y="3" width="8" height="7" fill="#332211" />
            <rect x="10" y="10" width="12" height="10" rx="1" fill={color} stroke="#332211" strokeWidth="1" />
            <rect x="12" y="20" width="8" height="9" fill="#2c3e50" />
          </svg>
        );
      case 'gingerhouse':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-md">
            <polygon points="16 2 6 11 26 11" fill="#8c3b3b" />
            <rect x="8" y="11" width="16" height="17" fill={color} stroke="#332211" strokeWidth="1" />
            <rect x="13" y="19" width="6" height="9" fill="#ffffff" opacity="0.8" />
          </svg>
        );
      case 'drum':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <rect x="4" y="6" width="16" height="12" rx="2" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M3 6h18 M3 18h18" stroke="#d4b483" strokeWidth="1.5" />
            <path d="M5 6l5 12 M19 6l-5 12" stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      case 'trumpet':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M3 9h12l6-5v16l-6-4H3z" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M5 9v6 M9 8v8" stroke="#332211" strokeWidth="1" />
          </svg>
        );
      case 'wreath':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <circle cx="12" cy="12" r="9" fill="none" stroke={color} strokeWidth="5" />
            <path d="M10 19h4v4h-4z" fill="#8c3b3b" />
          </svg>
        );
      case 'reindeer':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M12 5c-3 0-4 3-4 5v8c0 3 2 5 4 5s4-2 4-5v-8c0-2-1-5-4-5z" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M10 5l-4-4 M14 5l4-4" stroke="#332211" strokeWidth="1.2" fill="none" />
          </svg>
        );
      case 'snowman':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <circle cx="12" cy="7" r="5" fill="#ffffff" stroke="#332211" strokeWidth="1" />
            <circle cx="12" cy="16" r="7" fill="#ffffff" stroke="#332211" strokeWidth="1" />
            <path d="M10 4l4-2" stroke="#8c3b3b" strokeWidth="1.5" />
          </svg>
        );
      case 'mitten':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M7 7h10v13c0 2-1 3-3 3h-4c-2 0-3-1-3-3V7z" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M7 5h10v3H7z" fill="#f4f4f4" />
          </svg>
        );
      case 'hat':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M12 2c-3 0-6 3-6 8h12c0-5-3-8-6-8z" fill="#8c3b3b" />
            <rect x="4" y="10" width="16" height="3" rx="1" fill="#f4f4f4" />
            <circle cx="18" cy="3" r="2.5" fill="#f4f4f4" />
          </svg>
        );
      case 'horse':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M4 15h16c0 3-2 6-6 6h-4c-4 0-6-3-6-6z" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M6 15l4-8 5 4 4-5" fill="none" stroke="#332211" strokeWidth="1.5" />
          </svg>
        );
      case 'lantern':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <rect x="7" y="6" width="10" height="14" rx="2" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M12 3v3" stroke="#332211" strokeWidth="1.5" />
            <circle cx="12" cy="13" r="3" fill="#ffaa00" />
          </svg>
        );
      case 'pinecone':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <ellipse cx="12" cy="12" rx="6" ry="9" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M7 8l5 3 5-3 M7 12l5 3 5-3 M7 16l5 3 5-3" stroke="#332211" strokeWidth="0.8" fill="none" />
          </svg>
        );
      case 'snowglobe':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <circle cx="12" cy="10" r="8" fill={color} stroke="#332211" strokeWidth="1" opacity="0.85" />
            <rect x="8" y="18" width="8" height="4" rx="1" fill="#d4b483" stroke="#332211" strokeWidth="1" />
          </svg>
        );
      case 'snowflake1':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M12 2v20 M2 12h20 M4 4l16 16 M4 20L20 4" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        );
      case 'snowflake2':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <circle cx="12" cy="12" r="4" fill={color} />
            <path d="M12 1v22 M1 12h22" stroke={color} strokeWidth="2" />
          </svg>
        );
      case 'angel':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <circle cx="12" cy="6" r="3.5" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M6 11c0-3 3-5 6-5s6 2 6 5l-2 11H8l-2-11z" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M3 9c4-3 7 0 9 3 M21 9c-4-3-7 0-9 3" stroke="#d4b483" strokeWidth="2" fill="none" />
          </svg>
        );
      case 'icicle':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <polygon points="12 1 16 12 12 23 8 12" fill={color} stroke="#332211" strokeWidth="0.8" opacity="0.9" />
          </svg>
        );
      case 'ribbon':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M3 5c5-3 10 5 15 0s6 7 6 7-5 3-10-2-11 5-11-5z" fill={color} stroke="#332211" strokeWidth="1" />
          </svg>
        );
      case 'starburst':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M12 1l3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9z" fill={color} stroke="#332211" strokeWidth="0.8" />
          </svg>
        );
      case 'heart':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill={color} stroke="#332211" strokeWidth="1" />
          </svg>
        );
      case 'bow':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M12 12l-7-5c-2-1-3 1-2 3s3 3 5 2l4 0z M12 12l7-5c2-1 3 1 2 3s-3 3-5 2l-4 0z" fill={color} stroke="#332211" strokeWidth="1" />
            <circle cx="12" cy="12" r="2.5" fill="#d4b483" />
          </svg>
        );
      case 'lollipop':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <circle cx="12" cy="9" r="8" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M12 17v5" stroke="#d4b483" strokeWidth="2.5" />
            <path d="M6 9h12 M8 6l8 6" stroke="#ffffff" strokeWidth="2" opacity="0.7" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <circle cx="12" cy="12" r="8" fill={color} stroke="#332211" strokeWidth="1" />
          </svg>
        );
    }
  };

  return (
    <div className="relative min-h-dvh flex flex-col bg-[#2b2b2b]">
      <SnowEffect />
      <CathouseHeader />
      <div className="relative w-full flex flex-col items-center pb-24">
        {/* Render the roof/awning section once (Untitled3876_20261211200700_daff6b0e.png) */}
        <img 
          src="/assets/aistudio/Untitled3876_20261211200700_daff6b0e.png" 
          alt="" 
          className="w-full h-auto block"
        />

        {/* Below that, use just the plain wall background repeating downwards */}
        <div 
          className="w-full bg-repeat-y bg-top flex flex-col items-center pb-16 relative" 
          style={{ 
            backgroundImage: `url('/assets/aistudio/Untitled3876_20261211200708_abc718f5.png')`, 
            backgroundSize: '100% auto' 
          }} 
        >
          {/* Tree container pulled up higher with negative margin */}
          <div className="flex flex-col items-center -mt-[480px] md:-mt-[560px] px-4 box-border w-full max-w-[420px] z-20 relative">
            <div ref={treeRef} className="relative w-full pointer-events-auto">
              <img
                src="/assets/aistudio/Untitled3876_20261211201044_59c94e62.png"
                alt="SAPPHIRE Tree"
                className="w-full h-auto block drop-shadow-2xl"
                onClick={() => setActiveId(null)}
              />
              {/* Render placed decorations */}
              {decorations.map((item) => (
                <div
                  key={item.id}
                  className={`absolute z-30 cursor-grab active:cursor-grabbing touch-none flex items-center justify-center transition-transform ${
                    activeId === item.id ? 'scale-125 ring-2 ring-amber-300 rounded-xl bg-amber-400/20' : ''
                  }`}
                  style={{
                    left: `${item.x}%`,
                    top: `${item.y}%`,
                    width: `${item.size}px`,
                    height: `${item.size}px`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  onPointerDown={(e) => handlePointerDown(e, item.id)}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                >
                  {item.shape === 'custom_png' && item.imageUrl ? (
                    <img src={item.imageUrl} alt="Custom Ornament" className="w-full h-full object-contain drop-shadow-md pointer-events-none" />
                  ) : (
                    renderShapeSvg(item.shape, item.color)
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Decoration Tools Panel placed right under the tree with a natural tight gap */}
          <div className="w-full max-w-xl px-4 mt-8 pointer-events-auto z-20 relative">
            <TreeDecorations 
              decorations={decorations} 
              setDecorations={setDecorations} 
              activeId={activeId} 
              setActiveId={setActiveId} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}
