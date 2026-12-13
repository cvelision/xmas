/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { Trash2, Plus, Sparkles, Minus, Upload } from 'lucide-react';

export interface DecorationItem {
  id: string;
  shape: string;
  color: string;
  imageUrl?: string;
  x: number;
  y: number;
  size: number;
}

const VINTAGE_COLORS = [
  { name: 'Vintage Gold', hex: '#d4b483' },
  { name: 'Muted Burgundy', hex: '#8c3b3b' },
  { name: 'Sage Green', hex: '#738678' },
  { name: 'Dusty Rose', hex: '#c48b8b' },
  { name: 'Antique Blue', hex: '#768a9c' },
  { name: 'Warm Bronze', hex: '#a87d5b' },
  { name: 'Soft Cream', hex: '#e8e1d5' },
  { name: 'Charcoal', hex: '#4a4a4a' },
  { name: 'Muted Plum', hex: '#7a5266' },
  { name: 'Olive Green', hex: '#5f6f52' },
  { name: 'Warm Copper', hex: '#b36b39' },
  { name: 'Frosty Silver', hex: '#a6b1b7' },
  { name: 'Deep Emerald', hex: '#3b5343' },
  { name: 'Midnight Navy', hex: '#2c3e50' },
  { name: 'Warm Amber', hex: '#d9822b' },
];

const SHAPES = [
  { id: 'bauble', label: 'Classic Bauble' },
  { id: 'globe_stripes', label: 'Globe (Stripes)' },
  { id: 'globe_stars', label: 'Globe (Stars)' },
  { id: 'globe_snow', label: 'Globe (Snow)' },
  { id: 'globe_chevron', label: 'Globe (Chevron)' },
  { id: 'star', label: 'Gold Star' },
  { id: 'bell', label: 'Christmas Bell' },
  { id: 'candy', label: 'Candy Cane' },
  { id: 'cherry', label: 'Festive Cherry' },
  { id: 'stocking', label: 'Stocking' },
  { id: 'candle', label: 'Christmas Candle' },
  { id: 'holly', label: 'Holly Leaves' },
  { id: 'gingerbread', label: 'Gingerbread' },
  { id: 'gift', label: 'Gift Box' },
  { id: 'nutcracker', label: 'Nutcracker' },
  { id: 'gingerhouse', label: 'Ginger House' },
  { id: 'drum', label: 'Toy Drum' },
  { id: 'trumpet', label: 'Toy Trumpet' },
  { id: 'wreath', label: 'Xmas Wreath' },
  { id: 'reindeer', label: 'Reindeer' },
  { id: 'snowman', label: 'Snowman' },
  { id: 'mitten', label: 'Winter Mitten' },
  { id: 'hat', label: 'Santa Hat' },
  { id: 'horse', label: 'Rocking Horse' },
  { id: 'lantern', label: 'Lantern' },
  { id: 'pinecone', label: 'Pinecone' },
  { id: 'snowglobe', label: 'Snow Globe' },
  { id: 'snowflake1', label: 'Snowflake I' },
  { id: 'snowflake2', label: 'Snowflake II' },
  { id: 'angel', label: 'Christmas Angel' },
  { id: 'icicle', label: 'Glass Icicle' },
  { id: 'ribbon', label: 'Gold Ribbon' },
  { id: 'starburst', label: 'Starburst' },
  { id: 'heart', label: 'Heart Ornament' },
  { id: 'bow', label: 'Velvet Bow' },
  { id: 'lollipop', label: 'Swirl Lollipop' },
];

interface TreeDecorationsProps {
  decorations: DecorationItem[];
  setDecorations: React.Dispatch<React.SetStateAction<DecorationItem[]>>;
  activeId: string | null;
  setActiveId: (id: string | null) => void;
}

export function TreeDecorations({ decorations, setDecorations, activeId, setActiveId }: TreeDecorationsProps) {
  const [selectedColor, setSelectedColor] = useState(VINTAGE_COLORS[0].hex);
  const [selectedShape, setSelectedShape] = useState<string>('bauble');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddDecoration = () => {
    const newDec: DecorationItem = {
      id: Math.random().toString(36).substring(2, 9),
      shape: selectedShape,
      color: selectedColor,
      x: 50 + (Math.random() * 20 - 10),
      y: 45 + (Math.random() * 30 - 15),
      size: 34,
    };
    setDecorations((prev) => [...prev, newDec]);
    setActiveId(newDec.id);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      const newDec: DecorationItem = {
        id: Math.random().toString(36).substring(2, 9),
        shape: 'custom_png',
        color: selectedColor,
        imageUrl: dataUrl,
        x: 50 + (Math.random() * 20 - 10),
        y: 45 + (Math.random() * 30 - 15),
        size: 50,
      };
      setDecorations((prev) => [...prev, newDec]);
      setActiveId(newDec.id);
    };
    reader.readAsDataURL(file);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDeleteActive = () => {
    if (!activeId) return;
    setDecorations((prev) => prev.filter((d) => d.id !== activeId));
    setActiveId(null);
  };

  const handleSizeChange = (delta: number) => {
    if (!activeId) return;
    setDecorations((prev) =>
      prev.map((item) =>
        item.id === activeId
          ? { ...item, size: Math.max(16, Math.min(150, item.size + delta)) }
          : item
      )
    );
  };

  return (
    <div className="w-full max-w-xl mx-auto mt-2 px-4 pb-12 z-30 relative flex flex-col items-center gap-3">
      {/* Active Decoration Controls */}
      {activeId && (
        <div className="bg-stone-900/90 backdrop-blur-md px-4 py-2.5 rounded-xl border border-amber-500/30 flex items-center gap-3 shadow-xl animate-fadeIn">
          <span className="text-xs text-amber-200 font-serif">Adjust Selected:</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleSizeChange(-4)}
              className="flex items-center gap-1 px-3 py-1 bg-stone-800 hover:bg-stone-700 text-xs rounded-lg text-stone-200 border border-stone-700"
            >
              <Minus className="w-3 h-3" /> Smaller
            </button>
            <button
              onClick={() => handleSizeChange(4)}
              className="flex items-center gap-1 px-3 py-1 bg-stone-800 hover:bg-stone-700 text-xs rounded-lg text-stone-200 border border-stone-700"
            >
              <Plus className="w-3 h-3" /> Larger
            </button>
            <button
              onClick={handleDeleteActive}
              className="flex items-center gap-1 px-3 py-1 bg-red-950/80 hover:bg-red-900 text-xs rounded-lg text-red-200 border border-red-800/60"
            >
              <Trash2 className="w-3 h-3" /> Remove
            </button>
          </div>
        </div>
      )}

      {/* Decoration Tools */}
      <div className="w-full bg-transparent p-2 md:p-4 flex flex-col gap-3">
        {/* Custom PNG Upload Section */}
        <div className="flex flex-col gap-1">
          <input
            type="file"
            accept="image/png, image/*"
            ref={fileInputRef}
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-2.5 bg-stone-800/90 hover:bg-stone-700 text-amber-200 font-medium rounded-xl shadow transition-all flex items-center justify-center gap-2 text-xs uppercase border border-amber-500/30"
          >
            <Upload className="w-4 h-4" /> Upload Custom PNG Ornament
          </button>
        </div>

        {/* Shape Selector with Scrollable Grid */}
        <div className="flex flex-col gap-1">
          <div className="flex justify-between items-center px-1">
            <span className="text-xs text-amber-200/90 font-serif tracking-wider uppercase">Select Vintage Shape (35+ Options)</span>
            <span className="text-[11px] text-stone-400">Scroll to explore</span>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
            {SHAPES.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedShape(s.id)}
                className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all text-center ${
                  selectedShape === s.id
                    ? 'bg-amber-500/25 border-amber-400 text-amber-100 shadow-md scale-105'
                    : 'bg-stone-900/60 border-stone-800/80 hover:bg-stone-800/70 text-stone-300'
                }`}
              >
                <span className="text-[11px] font-medium leading-tight">{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Color Palette */}
        <div className="flex flex-col gap-1">
          <span className="text-xs text-amber-200/90 font-serif tracking-wider uppercase px-1">Vintage Color</span>
          <div className="flex flex-wrap gap-2 items-center justify-center bg-stone-900/40 p-2.5 rounded-xl border border-stone-800/60">
            {VINTAGE_COLORS.map((c) => (
              <button
                key={c.hex}
                onClick={() => setSelectedColor(c.hex)}
                className={`w-7 h-7 rounded-full border-2 transition-transform ${
                  selectedColor === c.hex ? 'scale-125 border-amber-300 ring-2 ring-amber-400/40' : 'border-stone-600/80 hover:scale-110'
                }`}
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
          </div>
        </div>

        {/* Place Button */}
        <button
          onClick={handleAddDecoration}
          className="w-full py-3 bg-amber-600/90 hover:bg-amber-600 text-stone-100 font-medium rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 tracking-wide uppercase text-sm mt-1 border border-amber-500/40"
          style={{ fontFamily: "'Cinzel', serif" }}
        >
          <Sparkles className="w-4 h-4 text-amber-200" /> Add to Tree
        </button>
      </div>
    </div>
  );
}
