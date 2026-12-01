import React from 'react';
import { ProfilVerisi } from '../types';

interface FooterProps {
  profil: ProfilVerisi;
}

export const Footer: React.FC<FooterProps> = ({ profil }) => {
  if (profil?.altBilgiGoster === false) {
    return null;
  }

  const solMetin = (
    profil.altBilgiSolMetin ?? `${profil.universite} Bilgisayar Mühendisliği`
  ).trim();
  const imzaGoster = profil.altBilgiImzaGoster ?? true;
  const imzaMetni = (profil.altBilgiImzaMetni ?? 'Kod ve ❤️ ile hazırlandı.').trim();

  return (
    <footer className="py-12 border-t border-white/5 text-xs text-slate-400">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <span className="font-bold text-white">{profil.isim}</span>
          {solMetin && <span> • {solMetin}</span>}
        </div>

        {imzaGoster && imzaMetni && (
          <div className="flex items-center gap-1.5 text-slate-400">
            <span>{imzaMetni}</span>
          </div>
        )}

        <div className="flex items-center gap-3">
          {(profil?.sosyalMedya || []).map((sosyal, i) => (
            <a
              key={i}
              href={sosyal.link}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              {sosyal.platform}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
