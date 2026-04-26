import { ShieldCheck, FileCheck, Award } from 'lucide-react';

export default function Legality() {
  const documents = [
    {
      title: 'NIB',
      desc: 'Nomor Induk Berusaha Terdaftar',
      icon: <ShieldCheck size={32} className="text-amber-600" />
    },
    {
      title: 'SIUP',
      desc: 'Surat Izin Usaha Perdagangan Resmi',
      icon: <FileCheck size={32} className="text-amber-600" />
    },
    {
      title: 'Sertifikat',
      desc: 'Sertifikat Badan Usaha Konstruksi',
      icon: <Award size={32} className="text-amber-600" />
    }
  ];

  return (
    <section className="py-16 bg-slate-900 text-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold">Legalitas Perusahaan Terjamin</h2>
          <p className="text-slate-400 mt-2">Kami beroperasi secara resmi dan memiliki seluruh perizinan yang sah.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {documents.map((doc, index) => (
            <div key={index} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-2xl flex items-center gap-6">
              <div className="bg-white/5 p-4 rounded-xl">
                {doc.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">{doc.title}</h3>
                <p className="text-slate-400 text-sm leading-snug">{doc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
