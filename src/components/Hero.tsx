import React from 'react';
import { ProfilVerisi, SutunBecerisi, NowStatus } from '../types';
import { cozumleUstRozetMetni } from '../data/defaultData';
import { Terminal, Smartphone, Brain, ArrowDown, Sparkles } from 'lucide-react';

interface HeroProps {
  profil: ProfilVerisi;
  sutunlar: SutunBecerisi[];
  now: NowStatus;
  sutunlariGoster?: boolean;
  vurguRengi?: string;
  ikincilRenk?: string;
}

export const Hero: React.FC<HeroProps> = ({
  profil,
  sutunlar,
  now,
  sutunlariGoster = true,
  vurguRengi = '#6366f1',
  ikincilRenk = '#06b6d4'
}) => {
  const ilkIsim = (profil.isim || 'Mustafa').trim().split(/\s+/)[0] || 'Mustafa';
  const anaCumle = profil.heroBaslik1 || `Merhaba, ben ${ilkIsim}.`;
  const binaryAI = '01000001 01001001'; // 8-bit ASCII: "AI"

  const cumleRef = React.useRef<HTMLSpanElement>(null);
  const binaryRef = React.useRef<HTMLSpanElement>(null);
  const beamRef = React.useRef<HTMLSpanElement>(null);
  const modRef = React.useRef<'cumle' | 'binary'>('cumle');
  const animRef = React.useRef<number | null>(null);
  const sweepingRef = React.useRef(false);

  const baslatGecis = React.useCallback((hedef: 'cumle' | 'binary') => {
    if (sweepingRef.current || modRef.current === hedef) return;
    sweepingRef.current = true;
    const baslangic = performance.now();
    const sure = 850; // ms

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const adim = (simdi: number) => {
      const gecen = simdi - baslangic;
      const oran = Math.min(1, gecen / sure);
      const p = easeInOutCubic(oran) * 100;

      if (cumleRef.current && binaryRef.current && beamRef.current) {
        if (hedef === 'binary') {
          // Soldan sağa: cümle soldan silinir, AI binary soldan belirir
          cumleRef.current.style.clipPath = `inset(-15% 0% -15% ${p}%)`;
          binaryRef.current.style.clipPath = `inset(-15% ${100 - p}% -15% 0%)`;
        } else {
          // Soldan sağa dönüş: AI binary soldan silinir, cümle soldan belirir
          binaryRef.current.style.clipPath = `inset(-15% 0% -15% ${p}%)`;
          cumleRef.current.style.clipPath = `inset(-15% ${100 - p}% -15% 0%)`;
        }
        beamRef.current.style.left = `${p}%`;
        beamRef.current.style.opacity = oran > 0.02 && oran < 0.98 ? '1' : '0';
      }

      if (oran < 1) {
        animRef.current = requestAnimationFrame(adim);
      } else {
        modRef.current = hedef;
        sweepingRef.current = false;
        if (beamRef.current) beamRef.current.style.opacity = '0';
      }
    };

    animRef.current = requestAnimationFrame(adim);
  }, []);

  React.useEffect(() => {
    // İlk durum: cümle tam görünür, binary gizli
    if (cumleRef.current) cumleRef.current.style.clipPath = 'inset(-15% 0% -15% 0%)';
    if (binaryRef.current) binaryRef.current.style.clipPath = 'inset(-15% 100% -15% 0%)';
    if (beamRef.current) beamRef.current.style.opacity = '0';

    const interval = setInterval(() => {
      const yeniHedef = modRef.current === 'cumle' ? 'binary' : 'cumle';
      baslatGecis(yeniHedef);
    }, 3600);

    return () => {
      clearInterval(interval);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [baslatGecis]);

  const getSutunIkon = (ikonAdi: string) => {
    switch (ikonAdi) {
      case 'Terminal': return <Terminal className="w-5 h-5 text-cyan-400" />;
      case 'Smartphone': return <Smartphone className="w-5 h-5 text-indigo-400" />;
      case 'Brain': return <Brain className="w-5 h-5 text-purple-400" />;
      default: return <Terminal className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <section id="hikaye" className="py-12 md:py-16">
      <div className="space-y-8">
        
        {/* Status Pill */}
        {(now.ustRozetGoster ?? true) && (
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-mono"
            style={{
              backgroundColor: `${vurguRengi}18`,
              borderColor: `${vurguRengi}35`,
              color: '#e2e8f0'
            }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse shrink-0"
              style={{ backgroundColor: now.ustRozetRenk || '#34d399' }}
            ></span>
            <span>{cozumleUstRozetMetni(now)}</span>
          </div>
        )}

        {/* Main Headline */}
        <div className="max-w-3xl space-y-4">
          <h1 className="max-[360px]:text-[22px] text-[26px] sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.15] max-w-full overflow-hidden">
            <span
              onClick={() => baslatGecis(modRef.current === 'cumle' ? 'binary' : 'cumle')}
              title="AI (01000001 01001001) ⇄ Merhaba"
              className="relative inline-grid items-center max-w-full align-bottom cursor-pointer select-none"
            >
              <span
                ref={cumleRef}
                className="[grid-area:1/1] whitespace-nowrap"
                style={{ clipPath: 'inset(-15% 0% -15% 0%)' }}
              >
                {anaCumle}
              </span>
              <span
                ref={binaryRef}
                style={{
                  color: ikincilRenk,
                  clipPath: 'inset(-15% 100% -15% 0%)'
                }}
                className="[grid-area:1/1] font-mono font-extrabold max-[360px]:text-[19px] text-[22px] sm:text-[32px] lg:text-[43px] tracking-tight whitespace-nowrap drop-shadow-[0_0_12px_rgba(6,182,212,0.35)]"
              >
                {binaryAI}
              </span>
              <span
                ref={beamRef}
                aria-hidden="true"
                style={{
                  left: '0%',
                  opacity: 0,
                  backgroundColor: ikincilRenk,
                  boxShadow: `0 0 14px 2px ${ikincilRenk}`
                }}
                className="pointer-events-none absolute top-[8%] bottom-[8%] w-[2.5px] sm:w-[3px] rounded-full z-10"
              />
            </span>
            <br />
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: `linear-gradient(to right, ${vurguRengi}, ${ikincilRenk}, #34d399)` }}
            >
              {profil.heroVurgu || 'Kodun arkasındaki mantığı,'}
            </span><br />
            {profil.heroBaslik2 || 'cepteki akıllı deneyime dönüştürüyorum.'}
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {profil.biyografi}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="#projeler"
            style={{ backgroundColor: vurguRengi }}
            className="px-5 py-2.5 rounded-xl hover:opacity-90 text-white font-medium text-xs shadow-lg flex items-center gap-2 transition"
          >
            <span>Projelerin Hikayelerini Oku</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
          <a
            href="#cihaz"
            className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 text-xs font-medium flex items-center gap-2 transition"
          >
            <Sparkles className="w-3.5 h-3.5" style={{ color: ikincilRenk }} />
            <span>Mobil Simülatörle Oyna</span>
          </a>
        </div>

        {/* 3 Pillars */}
        {sutunlariGoster && (
        <div id="sutunlar" className="pt-8">
          <div className="text-xs font-mono text-indigo-400 uppercase tracking-wider mb-4">
            Üç Temel Mühendislik Sütunum
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(sutunlar || []).map((sutun) => (
              <div
                key={sutun.id}
                className="glass-panel glass-panel-hover rounded-2xl p-5 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  {getSutunIkon(sutun.ikon)}
                </div>

                <h3 className="text-base font-bold text-white mb-1.5 group-hover:text-indigo-300 transition-colors">
                  {sutun.baslik}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  {sutun.kisaAciklama}
                </p>

                <p className="text-[11px] text-slate-400 leading-relaxed mb-4">
                  {sutun.detay}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-auto pt-2 border-t border-white/5">
                  {sutun.etiketler.map((etiket, i) => (
                    <span
                      key={i}
                      className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 text-slate-300 font-mono"
                    >
                      {etiket}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        )}

      </div>
    </section>
  );
};
