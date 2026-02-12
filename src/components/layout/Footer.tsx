// src/components/layout/Footer.tsx
import React from "react";
import { Cookie } from "lucide-react";

const Footer: React.FC = () => (
  <footer className="border-t border-stone-800 py-12 bg-stone-950">
    <div className="max-w-6xl mx-auto px-6 text-center">
      <Cookie className="w-8 h-8 text-stone-700 mx-auto mb-4" />
      <p className="text-stone-500 text-xs tracking-[0.3em] uppercase">
        Wings Cookies Authentic Bakery
      </p>
      <p className="text-stone-600 text-xs mt-2">
        © 2024 . Freshly Baked Every Day
      </p>
    </div>
  </footer>
);

export default Footer;
