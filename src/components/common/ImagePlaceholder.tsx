// src/components/common/ImagePlaceholder.tsx
import React, { useState } from "react";
import type { ImageType } from "../../types/Product";

interface ImagePlaceholderProps {
  type: ImageType;
  className?: string;
}

const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({
  type,
  className,
}) => {
  const [imgSrc, setImgSrc] = useState<string | null>(null);

  // Caminhos exatos para as imagens locais
  const localImages: Record<string, string> = {
    nyc: "/images/NYC/NYC.jpg",
    choconinho: "/images/CHOCONINHO/CHOCONINHO.jpg",
    nutella: "/images/NUTELLA/NUTELLA.jpg",
    red_velvet: "/images/RED VELVET/RED VELVET.jpg",
  };

  const currentSrc = imgSrc || localImages[type] || localImages["nyc"];

  const handleError = () => {
    // Fallback para um serviço de placeholder se a imagem local falhar
    setImgSrc(
      `https://placehold.co/600x600/1c1917/rose?text=${type.toUpperCase()}`,
    );
  };

  return (
    <div
      className={`w-full h-full relative overflow-hidden bg-stone-900 ${className}`}
    >
      <img
        src={currentSrc}
        alt={`Cookie ${type}`}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        onError={handleError}
        loading="lazy"
      />
      <div className="absolute inset-0 bg-stone-900/10 mix-blend-multiply pointer-events-none"></div>
    </div>
  );
};

export default ImagePlaceholder;
