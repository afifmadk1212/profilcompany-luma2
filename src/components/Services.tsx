import { Building2, Home, Paintbrush, ShieldCheck } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'Pembangunan Gedung',
      description: 'Konstruksi gedung perkantoran, ruko, dan fasilitas komersial dengan standar struktur SNI.',
      icon: <Building2 className="text-amber-600" size={32} />,
    },
    {
      title: 'Rumah Tinggal Mewah',
      description: 'Wujudkan rumah impian dengan desain modern dan pengerjaan mendetail hingga finishing.',
      icon: <Home className="text-amber-600" size={32} />,
    },
    {
      title: 'Renovasi & Interior',
      description: 'Transformasi ruang lama menjadi baru dengan solusi desain interior fungsional dan estetik.',
      icon: <Paintbrush className="text-amber-600" size={32} />,
    },
    {
      title: 'Pemeliharaan Fasilitas',
      description: 'Layanan pemeliharaan berkala untuk memastikan bangunan tetap dalam kondisi prima dan aman.',
      icon: <ShieldCheck className="text-amber-600" size={32} />,
    },
  ];

  return (
    <section id="layanan" className="py-20 md:py-32 bg-slate-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">Layanan Kami</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4">
            Solusi Konstruksi Terlengkap
          </h2>
          <p className="text-slate-600">
            Kami menyediakan berbagai layanan konstruksi yang dapat disesuaikan dengan kebutuhan dan budget proyek Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group border border-slate-100 hover:border-amber-100"
            >
              <div className="mb-6 p-4 bg-amber-50 w-fit rounded-xl group-hover:bg-amber-600 group-hover:text-white transition-colors">
                <div className="group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
