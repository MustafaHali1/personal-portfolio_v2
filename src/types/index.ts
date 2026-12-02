export interface SosyalMedya {
  platform: string;
  link: string;
  ikon: string;
}

export interface ProfilVerisi {
  isim: string;
  unvan: string;
  universite: string;
  biyografi: string;
  heroBaslik1?: string;
  heroVurgu?: string;
  heroBaslik2?: string;
  avatarUrl: string;
  eposta: string;
  lokasyon: string;
  sosyalMedya: SosyalMedya[];
  altBilgiGoster?: boolean;
  altBilgiSolMetin?: string;
  altBilgiImzaGoster?: boolean;
  altBilgiImzaMetni?: string;
}

export interface NowKart {
  id: string;
  ikon: string; // 'Compass' | 'Music' | 'Coffee' | 'BookOpen' | 'Terminal' | 'Cpu' | 'Zap' | 'Rocket' | 'Gamepad2' veya emoji
  renk: string; // hex color, e.g. '#818cf8'
  etiket: string;
  deger: string;
  altAciklama: string;
}

export interface NowStatus {
  calisilanKonu?: string;
  calanMuzik?: string;
  kahveSayisi?: number;
  okunanKaynak?: string;
  durumMesaji: string;
  kampus: string;
  ustRozetGoster?: boolean;
  ustRozetMetni?: string;
  ustRozetRenk?: string;
  bolumUstEtiket?: string;
  bolumBaslik?: string;
  altDavetGoster?: boolean;
  altDavetMetni?: string;
  sarjYuzdesi?: number;
  sarjOluyor?: boolean;
  kartlar?: NowKart[];
}

export interface SutunBecerisi {
  id: string;
  baslik: string;
  ikon: string;
  kisaAciklama: string;
  detay: string;
  etiketler: string[];
}

export interface Proje {
  id: string;
  baslik: string;
  kategori: string;
  kisaOzet: string;
  hikaye: string; // "Neden yaptım?" hikayesi
  teknolojiler: string[];
  resimUrl: string;
  canliLink?: string;
  githubLink?: string;
  oneCikan: boolean;
}

export interface TelefonUygulamasi {
  id: string;
  isim: string;
  ikon: string;
  baslik: string;
  icerik: string;
  baglantiUrl?: string;
  baglantiMetni?: string;
}

export interface BolumGorunurluk {
  sutunlar: boolean;
  simulator: boolean;
  projeler: boolean;
  suAn: boolean;
}

export interface TemaAyarlari {
  vurguRengi: string; // hex
  ikincilRenk: string;
  arkaPlanRengi?: string;
  koyuMod: boolean;
  gorunurluk?: BolumGorunurluk;
}

export interface PortfolyoVerisi {
  profil: ProfilVerisi;
  now: NowStatus;
  sutunlar: SutunBecerisi[];
  projeler: Proje[];
  telefonUygulamalari: TelefonUygulamasi[];
  tema: TemaAyarlari;
}
