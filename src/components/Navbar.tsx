import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ProfilVerisi, NowStatus } from '../types';
import { Github, Mail, Sparkles, Menu, X } from 'lucide-react';

interface NavbarProps {
  profil: ProfilVerisi;
  now: NowStatus;
  vurguRengi?: string;
  ikincilRenk?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  profil,
  now,
  vurguRengi = '#6366f1',
  ikincilRenk = '#06b6d4'
}) => {
  const [mobilMenuAcik, setMobilMenuAcik] = useState(false);

  const githubLink = profil?.sosyalMedya?.find(s => s.platform.toLowerCase() === 'github')?.link;

  const navLinkleri = [
    { href: '#hikaye', etiket: 'Hikayem', ozel: false },
    { href: '#sutunlar', etiket: 'Yazılım & AI', ozel: false },
    { href: '#cihaz', etiket: 'Mobil Simülatör', ozel: true },
    { href: '#projeler', etiket: 'Projeler', ozel: false },
    { href: '#su-an', etiket: 'Şu An', ozel: false },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#090c15]/85 border-b border-white/5 px-4 sm:px-6 py-3.5">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between gap-3">
          {/* Brand & Identity */}
          <Link to="/" className="flex items-center gap-3 group shrink-0 min-w-0">
            <div
              className="w-9 h-9 rounded-xl p-[1.5px] shadow-lg group-hover:scale-105 transition-transform shrink-0"
              style={{ backgroundImage: `linear-gradient(to top right, ${vurguRengi}, ${ikincilRenk})` }}
            >
              <div className="w-full h-full bg-[#0d1222] rounded-[10px] flex items-center justify-center font-bold text-white text-sm">
                MH
              </div>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-sm sm:text-base tracking-tight group-hover:text-indigo-300 transition-colors whitespace-nowrap">
                  {profil.isim}
                </span>
                <span className="hidden xl:inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  {now.durumMesaji || "Açık"}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block truncate">
                {profil.universite}
              </p>
            </div>
          </Link>

          {/* Center Nav Links */}
          <nav className="hidden lg:flex items-center gap-5 text-xs font-medium text-slate-300 whitespace-nowrap">
            {navLinkleri.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={link.ozel ? { color: ikincilRenk } : undefined}
                className="hover:text-white transition-colors flex items-center gap-1 whitespace-nowrap"
              >
                {link.ozel && <Sparkles className="w-3.5 h-3.5" style={{ color: ikincilRenk }} />}
                <span>{link.etiket}</span>
              </a>
            ))}
          </nav>

          {/* Right Action Links & Mobile Hamburger */}
          <div className="flex items-center gap-2 shrink-0">
            {githubLink && (
              <a
                href={githubLink}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/5 transition"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            )}

            <a
              href={`mailto:${profil.eposta}`}
              style={{ backgroundColor: vurguRengi }}
              className="px-3 py-1.5 rounded-lg hover:opacity-90 text-white text-xs font-medium shadow-md flex items-center gap-1.5 transition whitespace-nowrap"
              title="İletişim"
            >
              <Mail className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">İletişim</span>
            </a>

            <button
              type="button"
              onClick={() => setMobilMenuAcik((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 transition"
              aria-label={mobilMenuAcik ? 'Menüyü Kapat' : 'Menüyü Aç'}
            >
              {mobilMenuAcik ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobilMenuAcik && (
          <div className="lg:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-1.5 text-xs font-medium text-slate-200">
            <div className="px-3 py-1.5 mb-1 flex items-center gap-2 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>{now.durumMesaji || "Açık"}</span>
            </div>

            {navLinkleri.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobilMenuAcik(false)}
                style={link.ozel ? { color: ikincilRenk } : undefined}
                className="py-2 px-3 rounded-xl hover:bg-white/5 transition flex items-center gap-2"
              >
                {link.ozel && <Sparkles className="w-3.5 h-3.5" style={{ color: ikincilRenk }} />}
                <span>{link.etiket}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};
