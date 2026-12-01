import React from 'react';
import { NowStatus, ProfilVerisi } from '../types';
import { cozumleNowKartlar } from '../data/defaultData';
import {
  Coffee,
  Music,
  BookOpen,
  MapPin,
  Mail,
  Compass,
  Terminal,
  Cpu,
  Zap,
  Rocket,
  Gamepad2,
  Sparkles
} from 'lucide-react';

interface NowSectionProps {
  now: NowStatus;
  profil: ProfilVerisi;
  vurguRengi?: string;
}

const renderKartIkon = (ikon: string) => {
  switch (ikon) {
    case 'Compass': return <Compass className="w-4 h-4 shrink-0" />;
    case 'Music': return <Music className="w-4 h-4 shrink-0" />;
    case 'Coffee': return <Coffee className="w-4 h-4 shrink-0" />;
    case 'BookOpen': return <BookOpen className="w-4 h-4 shrink-0" />;
    case 'Terminal': return <Terminal className="w-4 h-4 shrink-0" />;
    case 'Cpu': return <Cpu className="w-4 h-4 shrink-0" />;
    case 'Zap': return <Zap className="w-4 h-4 shrink-0" />;
    case 'Rocket': return <Rocket className="w-4 h-4 shrink-0" />;
    case 'Gamepad2': return <Gamepad2 className="w-4 h-4 shrink-0" />;
    case 'Sparkles': return <Sparkles className="w-4 h-4 shrink-0" />;
    default: return <span className="text-sm leading-none shrink-0">{ikon || '✨'}</span>;
  }
};

export const NowSection: React.FC<NowSectionProps> = ({
  now,
  profil,
  vurguRengi = '#6366f1'
}) => {
  const kartlar = cozumleNowKartlar(now);
  const durumRengi = now.ustRozetRenk || '#34d399';

  return (
    <section id="su-an" className="py-12 border-t border-white/5">
      <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-4">
          <div>
            <div
              className="text-[10px] font-mono uppercase tracking-wider flex items-center gap-1.5"
              style={{ color: durumRengi }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse shrink-0"
                style={{ backgroundColor: durumRengi }}
              ></span>
              <span>{now.bolumUstEtiket ?? 'Canlı Geliştirici Durumu'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
              {now.bolumBaslik ?? 'Şu Anda Masamda Ne Var?'}
            </h2>
          </div>
          {now.kampus?.trim() && (
            <div className="text-xs font-mono text-slate-400 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: vurguRengi }} />
              <span>{now.kampus}</span>
            </div>
          )}
        </div>

        {kartlar.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kartlar.map((kart) => (
              <div
                key={kart.id}
                className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1 hover:border-white/10 transition"
              >
                <div
                  className="flex items-center gap-2 text-xs font-mono"
                  style={{ color: kart.renk || '#818cf8' }}
                >
                  {renderKartIkon(kart.ikon)}
                  <span className="truncate">{kart.etiket}</span>
                </div>
                <div className="text-sm font-semibold text-white mt-1 break-words">
                  {kart.deger}
                </div>
                {kart.altAciklama && (
                  <div className="text-[11px] text-slate-400">
                    {kart.altAciklama}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {(now.altDavetGoster ?? true) && (
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 border-t border-white/5">
            <p>
              {now.altDavetMetni ?? 'Staj, mobil proje fikirleri veya sadece bilgisayar mühendisliği üzerine sohbet etmek için:'}
            </p>
            <a
              href={`mailto:${profil.eposta}`}
              style={{ borderColor: `${vurguRengi}40` }}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border text-white font-medium flex items-center gap-2 transition shrink-0"
            >
              <Mail className="w-3.5 h-3.5" style={{ color: vurguRengi }} />
              <span>{profil.eposta}</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
};
