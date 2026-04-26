import { CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export default function About() {
  return (
    <section id="tentang" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          {/* Image Side */}
          <div className="w-full md:w-1/2 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop" 
                alt="Construction team" 
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 z-20 bg-amber-600 text-white p-8 rounded-xl shadow-xl hidden sm:block">
              <div className="text-4xl font-bold">15+</div>
              <div className="text-sm font-medium">Tahun Pengalaman</div>
            </div>
            {/* Decorative box */}
            <div className="absolute -top-6 -left-6 w-32 h-32 border-8 border-slate-100 -z-0"></div>
          </div>

          {/* Text Side */}
          <div className="w-full md:w-1/2">
            <div className="mb-6">
              <span className="text-amber-600 font-bold tracking-widest uppercase text-sm">Tentang Kami</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-6">
                Mitra Terpercaya dalam Mewujudkan Konstruksi Impian Anda
              </h2>
            </div>
            
            <p className="text-slate-600 mb-6 leading-relaxed">
              Maju Konstruksi adalah perusahaan jasa kontraktor yang berdedikasi tinggi dalam memberikan layanan pembangunan berkualitas di Indonesia. Kami mengedepankan ketepatan waktu, efisiensi biaya, dan standar keamanan kerja yang ketat.
            </p>
            
            <p className="text-slate-600 mb-8 leading-relaxed">
              Dengan tim ahli yang berpengalaman belasan tahun, kami telah menyelesaikan berbagai proyek mulai dari rumah tinggal mewah, ruko komersial, hingga pemeliharaan fasilitas industri dengan kepuasan klien yang konsisten.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                'Material Berkualitas Tinggi',
                'Pekerjaan Tepat Waktu',
                'Transparansi Biaya (RAB)',
                'Garansi Struktur Bangunan',
                'Tim Profesional Bersertifikat',
                'Layanan Purna Jual'
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-amber-600 shrink-0" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
