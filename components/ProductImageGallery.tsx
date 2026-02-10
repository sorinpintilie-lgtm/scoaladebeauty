'use client';

import { useState } from 'react';

type ProductImageGalleryProps = {
  images: string[];
  productName: string;
};

export default function ProductImageGallery({ images, productName }: ProductImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const safeImages = images.length ? images : [''];

  return (
    <div className="h-full grid grid-cols-[92px_1fr] gap-3 lg:gap-4 items-start">
      <div className="h-full overflow-y-auto custom-scrollbar pr-1 space-y-2">
        {safeImages.map((img, idx) => (
          <button
            key={`${img}-${idx}`}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`w-full h-20 lg:h-24 overflow-hidden rounded-xl transition-all ${
              activeIndex === idx ? 'ring-2 ring-[var(--accent)] shadow-md' : 'opacity-85 hover:opacity-100'
            }`}
            aria-label={`Vezi imaginea ${idx + 1}`}
          >
            <img src={img} alt={`${productName} miniatură ${idx + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      <div className="h-full overflow-hidden rounded-2xl shadow-[0_20px_40px_rgba(28,14,22,0.10)]">
        <img src={safeImages[activeIndex]} alt={productName} className="w-full h-full object-cover" />
      </div>
    </div>
  );
}

