/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';

export function SnowEffect() {
  const [flakes] = useState(() => 
    Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 5 + 3,
      duration: Math.random() * 6 + 4,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.7 + 0.3,
    }))
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      {flakes.map((f) => (
        <div
          key={f.id}
          className="absolute bg-white rounded-full animate-snowfall"
          style={{
            left: `${f.left}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            animationIterationCount: 'infinite',
            animationTimingFunction: 'linear',
          }}
        />
      ))}
    </div>
  );
}
