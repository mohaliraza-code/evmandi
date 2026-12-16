"use client";
import { useState } from "react";

export function Gallery({ images, title }: { images: string[]; title: string }) {
  const [i, setI] = useState(0);
  return (
    <div className="gallery">
      <div className="main">
        <img src={images[i]} alt={`${title}, photo ${i + 1}`} fetchPriority="high" />
      </div>
      {images.length > 1 && (
        <div className="thumbs">
          {images.map((src, n) => (
            <button key={n} type="button" aria-current={n === i} aria-label={`Photo ${n + 1}`} onClick={() => setI(n)}>
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
