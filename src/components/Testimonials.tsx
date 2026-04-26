import { Quote, Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Bpk. Ahmad Subarjo',
      role: 'Pemilik Rumah Tinggal',
      content: 'Sangat puas dengan hasil renovasi rumah saya. Tim Maju Konstruksi sangat profesional, transparan soal biaya, dan selesai tepat waktu sesuai jadwal.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop'
    },
    {
      name: 'Ibu Linda Permata',
      role: 'Direktur PT Cahaya Baru',
      content: 'Membangun kantor baru dengan Maju Konstruksi adalah keputusan terbaik. Koordinasi di lapangan sangat baik dan hasilnya sangat rapi.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop'
    },
    {
      name: 'Bpk. Hendra Wijaya',
      role: 'Pengelola Properti',
      content: 'Kualitas material dan pengerjaan struktur sangat kokoh. Mereka benar-benar memperhatikan detail kecil yang sering diabaikan kontraktor lain.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop'
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">Testimoni</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">
            Apa Kata Klien Kami
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-10 rounded-3xl shadow-sm relative border border-slate-100 flex flex-col h-full">
              <Quote size={40} className="text-amber-100 absolute top-8 right-8" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <p className="text-slate-600 italic mb-8 flex-grow leading-relaxed">
                &quot;{testimonial.content}&quot;
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-slate-50">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
