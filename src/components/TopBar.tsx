import { Phone, Mail, MapPin } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="bg-slate-950 text-white py-2 px-4 md:px-8 border-b border-white/5">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Desktop View */}
        <div className="hidden md:flex items-center space-x-6 text-sm">
          <a href="tel:085194191828" className="flex items-center gap-2 hover:text-amber-500 transition-colors">
            <Phone size={16} />
            <span>085194191828</span>
          </a>
          <a href="mailto:info@majukonstruksi.co.id" className="flex items-center gap-2 hover:text-amber-500 transition-colors">
            <Mail size={16} />
            <span>info@majukonstruksi.co.id</span>
          </a>
          <div className="flex items-center gap-2">
            <MapPin size={16} />
            <span>Jambi, Indonesia</span>
          </div>
        </div>

        {/* Mobile View */}
        <div className="flex md:hidden items-center justify-between w-full text-xs">
          <a href="https://wa.me/6285194191828" className="flex items-center gap-2 font-medium">
            <Phone size={14} className="text-amber-500" />
            <span>085194191828</span>
          </a>
          <a href="https://www.instagram.com/lumaspace.web/" target="_blank" rel="noopener noreferrer">
            <div className="w-6 h-6 border border-white/20 rounded flex items-center justify-center text-[10px] font-bold">IG</div>
          </a>
        </div>

        {/* Desktop Social */}
        <div className="hidden md:block">
          <a href="https://www.instagram.com/lumaspace.web/" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors text-sm font-bold tracking-widest">
            INSTAGRAM
          </a>
        </div>
      </div>
    </div>
  );
}
