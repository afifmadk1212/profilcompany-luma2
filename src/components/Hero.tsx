import { MessageCircle, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center bg-slate-950 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2070&auto=format&fit=crop')`,
        }}
      >
        <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-[1px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-3xl text-center md:text-left mx-auto md:mx-0">
          <span className="inline-block px-4 py-1.5 bg-amber-600/20 border border-amber-500/30 text-amber-500 text-sm font-bold tracking-widest rounded-full mb-6 uppercase">
            Terpercaya & Berpengalaman
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
            Membangun Masa Depan Dengan <span className="text-amber-500">Kualitas & Presisi</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed md:max-w-2xl">
            Solusi konstruksi terintegrasi untuk bangunan komersial, residensial, dan infrastruktur dengan standar profesional tinggi di seluruh Indonesia.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
            <a 
              href="#kontak"
              className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1 shadow-xl shadow-amber-900/20"
            >
              Konsultasi Gratis
              <ArrowRight size={20} />
            </a>
            <a 
              href="https://wa.me/6285194191828"
              className="w-full sm:w-auto bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all"
            >
              <MessageCircle size={22} className="text-green-400" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Decorative element */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-gradient-to-tl from-amber-600/10 to-transparent pointer-events-none"></div>
    </section>
  );
}
