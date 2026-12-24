import {
  BarChart3, BookOpen, Bot, Boxes, Building2, Calculator, Car, Clapperboard, Code2, CreditCard,
  Database, Eye, Film, Flower2, Gamepad2, Gem, Globe, GraduationCap, HardDrive, Headset, Image,
  Layers, Link2, ListChecks, Mail, MapPin, MessageCircle, Mic, Palette, PenLine, Play, Printer,
  Puzzle, QrCode, Radio, Receipt, Route, ScanBarcode, ScanFace, Scissors, Send, Server, Share2,
  Smartphone, Sparkles, Store, Ticket, Truck, Users, Utensils, type LucideIcon,
} from 'lucide-react';

const icons: Record<string, LucideIcon> = {
  bot: Bot, book: BookOpen, boxes: Boxes, building: Building2, calculator: Calculator, car: Car,
  card: CreditCard, chart: BarChart3, check: ListChecks, clapperboard: Clapperboard, code: Code2,
  database: Database, drive: HardDrive, eye: Eye, face: ScanFace, film: Film, flower: Flower2,
  gamepad: Gamepad2, gem: Gem, globe: Globe, headset: Headset, image: Image, layers: Layers,
  link: Link2, mail: Mail, map: MapPin, message: MessageCircle, mic: Mic, palette: Palette,
  pen: PenLine, play: Play, printer: Printer, puzzle: Puzzle, qr: QrCode, radio: Radio,
  receipt: Receipt, route: Route, scan: ScanBarcode, school: GraduationCap, scissors: Scissors,
  send: Send, server: Server, share: Share2, smartphone: Smartphone, sparkles: Sparkles,
  store: Store, ticket: Ticket, truck: Truck, users: Users, utensils: Utensils,
};

export default function ProjectIcon({ name, size = 22 }: { name: string; size?: number }) {
  const Icon = icons[name] ?? Layers;
  return <Icon size={size} strokeWidth={1.6} aria-hidden="true" />;
}
