import React, { useState, useEffect } from 'react';
import { NowStatus, TelefonUygulamasi } from '../types';
import { cozumlePilDurumu } from '../data/defaultData';
import { ExternalLink, CheckCircle2, Zap } from 'lucide-react';

interface PhoneSimulatorProps {
  uygulamalar: TelefonUygulamasi[];
  vurguRengi?: string;
  now?: NowStatus;
}

export const PhoneSimulator: React.FC<PhoneSimulatorProps> = ({
  uygulamalar = [],
  vurguRengi = '#6366f1',
  now
}) => {
  const [seciliUygulama, setSeciliUygulama] = useState<TelefonUygulamasi | null>(uygulamalar?.[0] || null);
  const [saat, setSaat] = useState<string>('23:45');
  const pil = cozumlePilDurumu(now);

  useEffect(() => {
    const guncelle = () => {
      const now = new Date();
      setSaat(now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }));
    };
    guncelle();
    const interval = setInterval(guncelle, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!uygulamalar || uygulamalar.length === 0) {
      setSeciliUygulama(null);
      return;
    }
    setSeciliUygulama((prev) => {
      const guncel = prev ? uygulamalar.find((u) => u.id === prev.id) : null;
      return guncel || uygulamalar[0];
    });
  }, [uygulamalar]);

  return (
    <div id="cihaz" className="py-6 px-2">
      <div className="relative w-full max-w-[325px] h-[600px] sm:h-[620px] mx-auto bg-[#111626] rounded-[44px] sm:rounded-[48px] p-3 sm:p-3.5 border-[4.5px] border-slate-700/80 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9),0_0_40px_0_rgba(99,102,241,0.2)]">
        {/* Inner Device Screen */}
        <div className="w-full h-full bg-[#090c16] rounded-[34px] sm:rounded-[36px] overflow-hidden flex flex-col justify-between border border-white/10 relative">
          {/* Top Status Bar & Dynamic Pill Notch */}
          <div className="pt-2 px-4 flex items-center justify-between text-[11px] font-mono text-slate-300 select-none">
            <span className="font-bold">{saat}</span>
            <div className="px-2 py-0.5 bg-black rounded-full flex items-center gap-1.5 border border-white/10 max-w-[130px]">
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse shrink-0"
                style={{ backgroundColor: pil.renk }}
              ></span>
              <span className="text-[9px] text-slate-300 font-sans truncate">
                {seciliUygulama ? seciliUygulama.isim : 'Android 15'}
              </span>
            </div>
            <div className="flex items-center gap-1 text-[10px]">
              <span className={pil.baglantiEtiketi === 'DND' ? 'text-rose-400 font-semibold' : 'text-slate-300'}>
                {pil.baglantiEtiketi}
              </span>
              {pil.sarjOluyor && (
                <Zap className="w-3 h-3 shrink-0 fill-current" style={{ color: pil.pilRengi }} />
              )}
              <span
                style={{ color: pil.pilRengi }}
                className={pil.yuzde <= 20 && !pil.sarjOluyor ? 'animate-pulse font-bold' : 'font-medium'}
              >
                {pil.yuzde}%
              </span>
              {/* Realistic Mini Battery Icon */}
              <div className="flex items-center shrink-0">
                <div
                  className={`w-5 h-2.5 rounded-[3px] border border-white/35 p-[1.5px] flex items-center ${
                    pil.yuzde <= 20 && !pil.sarjOluyor ? 'animate-pulse border-rose-400/70' : ''
                  }`}
                >
                  <div
                    className="h-full rounded-[1px] transition-all duration-300"
                    style={{
                      width: `${pil.yuzde}%`,
                      backgroundColor: pil.pilRengi
                    }}
                  />
                </div>
                <div className="w-[1.5px] h-1 bg-white/35 rounded-r-sm" />
              </div>
            </div>
          </div>

          {/* Screen Content */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3.5 custom-scroll">
            {/* Widget: Header Banner */}
            <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-950/80 via-slate-900 to-slate-950 border border-indigo-500/20">
              <div className="flex items-center justify-between text-[9px] font-mono text-indigo-300">
                <span>Mustafa Hali • Android OS</span>
                <span style={{ color: pil.renk }}>{pil.durumEtiketi}</span>
              </div>
              <div className="text-xs font-bold text-white mt-1">
                Mobil Geliştirici Masası
              </div>
              <p className="text-[10px] text-slate-400 mt-0.5">
                Uygulama simgelerine dokunarak detayları inceleyin:
              </p>
            </div>

            {/* App Grid */}
            <div>
              <div className="text-[10px] font-mono text-slate-400 mb-2 flex items-center justify-between">
                <span>Uygulama Çekmecesi</span>
                <span style={{ color: vurguRengi }} className="text-[9px]">Dokun & Çalıştır</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[10px]">
                {(uygulamalar || []).map((app) => {
                  const aktif = seciliUygulama?.id === app.id;
                  return (
                    <button
                      key={app.id}
                      onClick={() => setSeciliUygulama(app)}
                      style={
                        aktif
                          ? { borderColor: vurguRengi, backgroundColor: `${vurguRengi}26` }
                          : undefined
                      }
                      className={`p-2.5 rounded-2xl border transition-all text-left flex flex-col justify-between h-20 ${
                        aktif
                          ? 'text-white shadow-md'
                          : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10 hover:border-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="text-xl">{app.ikon}</span>
                        {aktif && <CheckCircle2 className="w-3.5 h-3.5" style={{ color: vurguRengi }} />}
                      </div>
                      <span className="font-medium truncate text-[11px] mt-1">{app.isim}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected App Detail Window */}
            {seciliUygulama && (
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-2 animate-fadeIn">
                <div className="flex items-center gap-1.5 text-xs font-bold text-white pb-1.5 border-b border-white/10">
                  <span>{seciliUygulama.ikon}</span>
                  <span className="truncate">{seciliUygulama.baslik}</span>
                </div>

                <p className="text-[11px] text-slate-300 leading-relaxed">
                  {seciliUygulama.icerik}
                </p>

                {seciliUygulama.baglantiUrl && (
                  <a
                    href={seciliUygulama.baglantiUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ backgroundColor: vurguRengi }}
                    className="inline-flex items-center gap-1.5 mt-1 px-3 py-1 rounded-lg hover:opacity-90 text-white text-[10px] font-medium transition"
                  >
                    <span>{seciliUygulama.baglantiMetni || 'Aç'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Home Gesture Bar */}
          <div className="py-2 flex justify-center bg-transparent">
            <div className="w-24 h-1 bg-white/30 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
