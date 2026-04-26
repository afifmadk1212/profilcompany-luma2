export default function Projects() {
  const projects = [
    {
      title: 'Modern Office Tower',
      location: 'Jakarta Selatan',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
      category: 'Komersial'
    },
    {
      title: 'Luxury Villa Residence',
      location: 'Bali',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop',
      category: 'Residensial'
    },
    {
      title: 'Industrial Warehouse',
      location: 'Cikarang',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop',
      category: 'Industri'
    },
    {
      title: 'Public Bridge Construction',
      location: 'Jawa Tengah',
      image: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?q=80&w=2070&auto=format&fit=crop',
      category: 'Infrastruktur'
    }
  ];

  return (
    <section id="proyek" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl text-center md:text-left">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">Portofolio</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4">
              Proyek Terbaru Kami
            </h2>
            <p className="text-slate-600">
              Beberapa hasil karya terbaik yang telah kami selesaikan dengan penuh dedikasi dan standar kualitas tinggi.
            </p>
          </div>
          <button className="hidden md:block border-2 border-slate-900 text-slate-900 px-8 py-3 rounded-lg font-bold hover:bg-slate-900 hover:text-white transition-all">
            Lihat Semua Proyek
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg h-[400px]">
              <img 
                src={project.image} 
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-80 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block px-3 py-1 bg-amber-600 text-white text-xs font-bold rounded-md mb-3">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-slate-300 flex items-center gap-2">
                  <span className="w-4 h-[1px] bg-amber-500"></span>
                  {project.location}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <button className="w-full border-2 border-slate-900 text-slate-900 px-8 py-4 rounded-lg font-bold">
            Lihat Semua Proyek
          </button>
        </div>
      </div>
    </section>
  );
}
