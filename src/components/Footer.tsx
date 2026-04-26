import { Phone, Mail, Share2, MessageCircle, Globe } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <span className="text-2xl font-bold tracking-tighter">
                MAJU<span className="text-blue-500">KONSTRUKSI</span>
              </span>
            </Link>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Solusi konstruksi terpercaya sejak 2009. Membangun dengan standar kualitas tinggi untuk kepuasan pelanggan yang maksimal.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/lumaspace.web/" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-amber-600 p-3 rounded-xl transition-all">
                <Share2 size={20} />
              </a>
              <a href="#" className="bg-white/5 hover:bg-amber-600 p-3 rounded-xl transition-all">
                <MessageCircle size={20} />
              </a>
              <a href="#" className="bg-white/5 hover:bg-amber-600 p-3 rounded-xl transition-all">
                <Globe size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Layanan</h4>
            <ul className="space-y-4 text-slate-400">
              <li><Link href="#layanan" className="hover:text-amber-400 transition-colors">Pembangunan Gedung</Link></li>
              <li><Link href="#layanan" className="hover:text-amber-400 transition-colors">Rumah Tinggal</Link></li>
              <li><Link href="#layanan" className="hover:text-amber-400 transition-colors">Renovasi & Interior</Link></li>
              <li><Link href="#layanan" className="hover:text-amber-400 transition-colors">Pemeliharaan Bangunan</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Navigasi</h4>
            <ul className="space-y-4 text-slate-400">
              <li><Link href="#" className="hover:text-amber-400 transition-colors">Beranda</Link></li>
              <li><Link href="#tentang" className="hover:text-amber-400 transition-colors">Tentang Kami</Link></li>
              <li><Link href="#proyek" className="hover:text-amber-400 transition-colors">Portofolio</Link></li>
              <li><Link href="#kontak" className="hover:text-amber-400 transition-colors">Kontak</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Hubungi Kami</h4>
            <ul className="space-y-6">
              <li className="flex items-center gap-4 text-slate-400">
                <Phone size={20} className="text-amber-500" />
                <span>085194191828</span>
              </li>
              <li className="flex items-center gap-4 text-slate-400">
                <Mail size={20} className="text-amber-500" />
                <span>info@majukonstruksi.co.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Maju Konstruksi. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm text-slate-500">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
