import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="kontak" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Info Side */}
          <div className="w-full lg:w-5/12">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">Kontak Kami</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-8">
              Konsultasikan Rencana <br className="hidden md:block" /> Konstruksi Anda
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8 mb-12">
              <div className="flex items-start gap-6">
                <div className="bg-amber-50 p-4 rounded-xl text-amber-600 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1 text-sm uppercase tracking-wide">WhatsApp</h4>
                  <p className="text-slate-600 font-medium">085194191828</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="bg-amber-50 p-4 rounded-xl text-amber-600 shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1 text-sm uppercase tracking-wide">Email</h4>
                  <p className="text-slate-600 font-medium">info@majukonstruksi.co.id</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="bg-amber-50 p-4 rounded-xl text-amber-600 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1 text-sm uppercase tracking-wide">Alamat</h4>
                  <p className="text-slate-600 font-medium leading-relaxed">Jambi, Indonesia</p>
                </div>
              </div>
            </div>

            <a 
              href="https://wa.me/6285194191828"
              className="group flex flex-col p-8 bg-slate-950 rounded-3xl text-white relative overflow-hidden transition-all hover:bg-slate-900 shadow-2xl shadow-slate-200"
            >
              <div className="flex justify-between items-center mb-4 relative z-10">
                <h4 className="text-xl font-bold">Respon Cepat via WA</h4>
                <div className="p-3 bg-green-500 text-white rounded-full">
                  <MessageCircle size={20} />
                </div>
              </div>
              <p className="text-slate-400 mb-6 relative z-10">Klik untuk memulai chat dengan tim teknis kami untuk estimasi biaya.</p>
              <span className="text-amber-500 font-bold flex items-center gap-2 group-hover:gap-4 transition-all relative z-10">
                Chat Sekarang <Send size={16} />
              </span>
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-amber-600/10 rounded-full blur-3xl"></div>
            </a>
          </div>

          {/* Form Side */}
          <div className="w-full lg:w-7/12">
            <div className="bg-slate-50 p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm">
              <form className="space-y-8">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Nama Lengkap</label>
                  <input 
                    type="text" 
                    className="w-full bg-white px-6 py-5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                    placeholder="Masukkan nama Anda"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Pesan / Detail Proyek</label>
                  <textarea 
                    rows={6}
                    className="w-full bg-white px-6 py-5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                    placeholder="Jelaskan kebutuhan pembangunan atau renovasi Anda..."
                  ></textarea>
                </div>
                <button className="w-full bg-amber-600 text-white py-6 rounded-2xl font-bold text-lg hover:bg-amber-700 transition-all flex items-center justify-center gap-3 shadow-xl shadow-amber-900/10">
                  Kirim Pesan Sekarang
                  <Send size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="mt-16 rounded-[2.5rem] overflow-hidden h-[400px] shadow-sm border border-slate-100 relative group">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127641.13962649646!2d103.52229272895692!3d-1.6062758150244675!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e2586616428787f%3A0x3039d80b220cc30!2sJambi!5e0!3m2!1sid!2sid!4v1714144000000!5m2!1sid!2sid" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700"
          ></iframe>
          <div className="absolute inset-0 pointer-events-none border-[12px] border-white/50 rounded-[2.5rem]"></div>
        </div>
      </div>
    </section>
  );
}
