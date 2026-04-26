import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <a 
      href="https://wa.me/6285194191828"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[99] bg-green-500 text-white p-4 rounded-full shadow-2xl shadow-green-500/40 hover:bg-green-600 transition-all hover:scale-110 flex items-center gap-2 group"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle size={28} />
      <span className="max-w-0 overflow-hidden group-hover:max-w-[150px] transition-all duration-500 font-bold whitespace-nowrap">
        Hubungi Kami
      </span>
    </a>
  );
}
