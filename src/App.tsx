/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CathouseHeader } from './components/CathouseHeader';
import { SnowEffect } from './components/SnowEffect';
import { TreeDecorations, DecorationItem } from './components/TreeDecorations';
import { useState, useRef, useEffect } from 'react';

export default function App() {
  const [width] = useState(() => Number(localStorage.getItem('tree_width')) || 420);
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
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M10 2h4v3h-4z" fill="#d4b483" />
            <circle cx="12" cy="14" r="8" fill={color} stroke="#332211" strokeWidth="1" />
            <circle cx="9" cy="11" r="2" fill="white" opacity="0.5" />
          </svg>
        );
      case 'globe_stripes':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M10 2h4v3h-4z" fill="#d4b483" />
            <circle cx="12" cy="14" r="8" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M5 11h14 M5 17h14" stroke="#ffffff" strokeWidth="1.5" opacity="0.7" />
          </svg>
        );
      case 'globe_stars':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M10 2h4v3h-4z" fill="#d4b483" />
            <circle cx="12" cy="14" r="8" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M12 9l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#ffffff" opacity="0.8" />
            <path d="M8 15l0.5 1 1 0.5-1 0.5-0.5 1-0.5-1-1-0.5 1-0.5z" fill="#ffffff" opacity="0.8" />
          </svg>
        );
      case 'globe_snow':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M10 2h4v3h-4z" fill="#d4b483" />
            <circle cx="12" cy="14" r="8" fill={color} stroke="#332211" strokeWidth="1" />
            <circle cx="10" cy="12" r="1" fill="#ffffff" />
            <circle cx="15" cy="11" r="1.2" fill="#ffffff" />
            <circle cx="13" cy="16" r="1" fill="#ffffff" />
          </svg>
        );
      case 'globe_chevron':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M10 2h4v3h-4z" fill="#d4b483" />
            <circle cx="12" cy="14" r="8" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M6 10l6 4 6-4 M6 15l6 4 6-4" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.7" />
          </svg>
        );
      case 'star':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill={color} stroke="#332211" strokeWidth="0.8" />
          </svg>
        );
      case 'bell':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M12 2C9 2 7 5 7 9v6l-2 3v1h14v-1l-2-3V9c0-4-2-7-5-7z M12 21a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2z" fill={color} stroke="#332211" strokeWidth="1" />
          </svg>
        );
      case 'candy':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M7 4c-2 2-2 6 0 8l10 10c2 2 6 2 8 0s2-6 0-8L7 4z" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M11 7l6 6 M8 10l6 6" stroke="#ffffff" strokeWidth="2" opacity="0.6" />
          </svg>
        );
      case 'cherry':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M12 3c3 0 6 3 6 5s-3 3-6 5" fill="none" stroke="#553311" strokeWidth="1.5" />
            <circle cx="8" cy="16" r="5" fill={color} stroke="#332211" strokeWidth="1" />
            <circle cx="16" cy="16" r="5" fill={color} stroke="#332211" strokeWidth="1" />
          </svg>
        );
      case 'stocking':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M8 2h8v4H8z M8 6h8v7c0 3-2 5-5 5H9c-3 0-5-2-5-5V9h4z" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M8 2h8v3H8z" fill="#f4f4f4" />
          </svg>
        );
      case 'candle':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <rect x="8" y="8" width="8" height="13" rx="1" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M12 8V5" stroke="#332211" strokeWidth="1" />
            <ellipse cx="12" cy="4" rx="2" ry="3" fill="#ffaa00" />
          </svg>
        );
      case 'holly':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M12 2c3 3 5 7 2 11-3 4-8 4-10 1-1-3 1-8 8-12z" fill={color} stroke="#332211" strokeWidth="1" />
            <circle cx="12" cy="14" r="3" fill="#8c3b3b" />
          </svg>
        );
      case 'gingerbread':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <circle cx="12" cy="5" r="3" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M7 8h10l2 6-3 1v7h-2v-5h-2v5H9v-7l-3-1z" fill={color} stroke="#332211" strokeWidth="1" />
          </svg>
        );
      case 'gift':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <rect x="5" y="8" width="14" height="13" rx="1" fill={color} stroke="#332211" strokeWidth="1" />
            <rect x="4" y="6" width="16" height="3" rx="0.5" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M12 6v15 M5 12h14" stroke="#d4b483" strokeWidth="1.5" />
          </svg>
        );
      case 'nutcracker':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <rect x="9" y="3" width="6" height="5" fill="#332211" />
            <rect x="8" y="8" width="8" height="8" rx="1" fill={color} stroke="#332211" strokeWidth="1" />
            <rect x="9" y="16" width="6" height="6" fill="#2c3e50" />
          </svg>
        );
      case 'gingerhouse':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <polygon points="12 2 4 9 20 9" fill="#8c3b3b" />
            <rect x="6" y="9" width="12" height="12" fill={color} stroke="#332211" strokeWidth="1" />
            <rect x="10" y="14" width="4" height="7" fill="#ffffff" opacity="0.8" />
          </svg>
        );
      case 'drum':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <rect x="5" y="7" width="14" height="10" rx="2" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M4 7h16 M4 17h16" stroke="#d4b483" strokeWidth="1.5" />
            <path d="M6 7l4 10 M18 7l-4 10" stroke="#ffffff" strokeWidth="1" />
          </svg>
        );
      case 'trumpet':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M4 10h10l6-4v12l-6-4H4z" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M6 10v4 M10 9v6" stroke="#332211" strokeWidth="1" />
          </svg>
        );
      case 'wreath':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <circle cx="12" cy="12" r="8" fill="none" stroke={color} strokeWidth="4" />
            <path d="M10 20h4v3h-4z" fill="#8c3b3b" />
          </svg>
        );
      case 'reindeer':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M12 6c-2 0-3 2-3 4v6c0 2 1 4 3 4s3-2 3-4v-6c0-2-1-4-3-4z" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M10 6l-3-4 M14 6l3-4" stroke="#332211" strokeWidth="1.2" fill="none" />
          </svg>
        );
      case 'snowman':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <circle cx="12" cy="8" r="4" fill="#ffffff" stroke="#332211" strokeWidth="1" />
            <circle cx="12" cy="16" r="6" fill="#ffffff" stroke="#332211" strokeWidth="1" />
            <path d="M10 5l4-2" stroke="#8c3b3b" strokeWidth="1.5" />
          </svg>
        );
      case 'mitten':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M8 8h8v12c0 2-1 3-3 3h-2c-2 0-3-1-3-3V8z" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M8 6h8v3H8z" fill="#f4f4f4" />
          </svg>
        );
      case 'hat':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M12 3c-3 0-5 3-5 7h10c0-4-2-7-5-7z" fill="#8c3b3b" />
            <rect x="5" y="10" width="14" height="3" rx="1" fill="#f4f4f4" />
            <circle cx="17" cy="4" r="2" fill="#f4f4f4" />
          </svg>
        );
      case 'horse':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M5 16h14c0 3-2 5-5 5h-4c-3 0-5-2-5-5z" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M7 16l3-8 4 4 3-6" fill="none" stroke="#332211" strokeWidth="1.5" />
          </svg>
        );
      case 'lantern':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <rect x="8" y="7" width="8" height="12" rx="2" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M12 4v3" stroke="#332211" strokeWidth="1.5" />
            <circle cx="12" cy="13" r="2.5" fill="#ffaa00" />
          </svg>
        );
      case 'pinecone':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <ellipse cx="12" cy="13" rx="5" ry="8" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M8 9l4 3 4-3 M8 13l4 3 4-3" stroke="#332211" strokeWidth="0.8" fill="none" />
          </svg>
        );
      case 'snowglobe':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <circle cx="12" cy="11" r="7" fill={color} stroke="#332211" strokeWidth="1" opacity="0.8" />
            <rect x="9" y="18" width="6" height="4" rx="1" fill="#d4b483" stroke="#332211" strokeWidth="1" />
          </svg>
        );
      case 'snowflake1':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M12 2v20 M2 12h20 M5 5l14 14 M5 19L19 5" stroke={color} strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case 'snowflake2':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <circle cx="12" cy="12" r="3" fill={color} />
            <path d="M12 2v20 M2 12h20" stroke={color} strokeWidth="1.5" />
          </svg>
        );
      case 'angel':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <circle cx="12" cy="7" r="3" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M6 12c0-3 3-4 6-4s6 1 6 4l-2 9H8l-2-9z" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M4 10c3-2 6 0 8 2 M20 10c-3-2-6 0-8 2" stroke="#d4b483" strokeWidth="1.5" fill="none" />
          </svg>
        );
      case 'icicle':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <polygon points="12 2 15 12 12 22 9 12" fill={color} stroke="#332211" strokeWidth="0.8" opacity="0.9" />
          </svg>
        );
      case 'ribbon':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M4 6c4-2 8 4 12 0s4 6 4 6-4 2-8-2-8 4-8-4z" fill={color} stroke="#332211" strokeWidth="1" />
          </svg>
        );
      case 'starburst':
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
            <path d="M12 2l2 8 8 2-8 2-2 8-2-8-8-2 8-2 2-8z" fill={color} stroke="#332211" strokeWidth="0.8" />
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
            <circle cx="12" cy="10" r="7" fill={color} stroke="#332211" strokeWidth="1" />
            <path d="M12 17v5" stroke="#d4b483" strokeWidth="2" />
            <path d="M7 10h10 M9 7l6 6" stroke="#ffffff" strokeWidth="1.5" opacity="0.6" />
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
        <img 
          src="/assets/aistudio/Untitled3876_20261211200700_daff6b0e.png" 
          alt="" 
          className="w-full h-auto block"
        />
        {/* Wall background container ends right after decoration tools */}
        <div 
          className="w-full bg-repeat-y bg-top flex flex-col items-center pb-16" 
          style={{ 
            backgroundImage: `url('/assets/aistudio/Untitled3876_20261211200708_abc718f5.png')`, 
            backgroundSize: '100% auto' 
          }} 
        >
          {/* Tree and Heading container */}
          <div 
            className="flex flex-col items-center mt-4 px-4 box-border w-full"
            style={{ maxWidth: `min(${width}px, 92vw)` }}
          >
            <h2 
              className="mb-4 text-center text-amber-100 text-base sm:text-xl md:text-3xl font-bold tracking-wider uppercase whitespace-nowrap" 
              style={{ 
                fontFamily: "'Playfair Display', serif",
                textShadow: '0 0 12px rgba(255,220,130,0.8), 0 0 25px rgba(255,180,50,0.5), 0 0 40px rgba(255,200,80,0.3)'
              }}
            >
              DECORATE THE TREE
            </h2>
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
                    activeId === item.id ? 'scale-125 ring-2 ring-amber-300 rounded-full bg-amber-400/20' : ''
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
                  {renderShapeSvg(item.shape, item.color)}
                </div>
              ))}
            </div>
          </div>

          {/* Decoration Tools Panel placed BELOW the tree in natural flow */}
          <div className="w-full max-w-xl px-4 mt-8 pointer-events-auto">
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
