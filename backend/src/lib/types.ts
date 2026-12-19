export interface PortalMeta {
  orgName: string;
  orgFullName: string;
  cabinetName: string;
  year: string;
  hashtag: string;
  taglineHtml: string;
  heroTitle: string;
  heroDesc: string;
  logoPath: string;
  wordmarkPath: string;
  folderIconPath: string;
  address: string;
  email: string;
  whatsapp: string;
  whatsappUrl: string;
  instagram: string;
  instagramUrl: string;
  tiktok: string;
  tiktokUrl: string;
  youtube: string;
  youtubeUrl: string;
  linkedin: string;
  linkedinUrl: string;
}

export interface TickerConfig {
  badge: string;
  items: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface NavChild {
  label: string;
  desc: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  id: string;
  children?: NavChild[];
}

export interface StatItem {
  value: string;
  label: string;
}

export interface LeaderProfile {
  initials: string;
  role: string;
  name: string;
  prodi: string;
}

export interface LeadershipConfig {
  president: LeaderProfile;
  vicePresident: LeaderProfile;
  philosophyName: string;
  quote: string;
  greetingTitle: string;
  greetingBody: string;
}

export interface LogoAnatomyItem {
  id: string;
  num: number;
  title: string;
  subtitle: string;
  desc: string;
  pos: { top: string; left: string };
}

export interface VisionMissionConfig {
  vision: string;
  missions: { title: string; desc: string }[];
  coreValues: { code: string; name: string; desc: string }[];
}

export interface MinistryItem {
  id: string;
  group: string;
  short: string;
  name: string;
  lead: string;
  tagline: string;
  units: string[];
  programs: string[];
  instagram: string;
}

export interface LembagaItem {
  code: string;
  category: string;
  name: string;
  focus: string;
  desc: string;
  schedule: string;
  contact: string;
  icon?: string;
}

export interface SopStep {
  step: string;
  points: string[];
}

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  desc: string;
  sla: string;
  hasSop: boolean;
  spsUrl?: string;
  sopSteps?: SopStep[];
  ketentuanUmum?: string[];
  jamOperasional?: string[];
  ketentuanRevisi?: string[];
  note?: string;
}

export interface NewsItem {
  id: string;
  category: string;
  ministry: string;
  date: string;
  readTime: string;
  coverTheme: string;
  title: string;
  excerpt: string;
  content: string[];
  tags: string[];
}

export interface AnnouncementItem {
  id: string;
  tag: string;
  title: string;
  date: string;
  desc: string;
  cta: string;
  href: string;
}

export interface CalendarEvent {
  month: string;
  day: string;
  mon: string;
  title: string;
  place: string;
  tag: string;
}

export interface RecruitmentConfig {
  timeline: { step: string; title: string; date: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

export interface WallOfStarItem {
  name: string;
  prodi: string;
  category: string;
  tier: string;
  award: string;
  project: string;
  year: string;
}

export interface HeroOrbitImageItem {
  src: string;
  tag?: string;
  title?: string;
  alt?: string;
  href?: string;
}

export interface HeroOrbitConfig {
  kicker?: string;
  modelPath?: string;
  shape?: string;
  radiusX?: number;
  radiusY?: number;
  rotation?: number;
  duration?: number;
  itemSize?: number;
  depth?: number;
  showPath?: boolean;
  images: HeroOrbitImageItem[];
}

export interface PortalContent {
  meta: PortalMeta;
  ticker: TickerConfig;
  nav: NavItem[];
  stats: StatItem[];
  heroOrbit?: HeroOrbitConfig;
  leadership: LeadershipConfig;
  logoAnatomy: LogoAnatomyItem[];
  visionMission: VisionMissionConfig;
  ministries: MinistryItem[];
  lembaga: LembagaItem[];
  services: ServiceItem[];
  spsUrl: string;
  news: NewsItem[];
  announcements: AnnouncementItem[];
  calendar: CalendarEvent[];
  recruitment: RecruitmentConfig;
  wallOfStar: WallOfStarItem[];
}

export type TicketStatus = "Diterima" | "Diproses" | "Selesai" | "Ditolak";

export interface ServiceTicket {
  ticketId: string;
  jenis: string;
  nama: string;
  nim: string;
  kontak: string;
  tanggalAcara: string;
  subjek: string;
  pesan: string;
  status: TicketStatus;
  createdAt: string;
}

export interface OprecApplication {
  regId: string;
  nama: string;
  nim: string;
  prodi: string;
  angkatan: string;
  pilihan1: string;
  pilihan2: string;
  kontak: string;
  driveUrl: string;
  motivasi: string;
  createdAt: string;
}
