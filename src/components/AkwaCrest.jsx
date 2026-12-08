import React from 'react';

export function AkwaCrest({ className = 'h-10 w-10', watermark = false }) {
  return (
    <img
      src="/akwa-united-logo.png"
      alt="Akwa United FC Official Crest"
      className={`${className} object-contain select-none ${watermark ? 'grayscale opacity-90' : ''}`}
    />
  );
}
