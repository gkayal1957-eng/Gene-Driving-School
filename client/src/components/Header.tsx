import { Phone, MessageSquare } from "lucide-react";

export function Header() {
  return (
    <header className="w-full bg-[#f4f6f8] py-4 z-50 relative border-b border-border/40">
      <div className="container mx-auto px-4 md:px-8 max-w-[1000px] flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
        
        <div className="flex flex-col items-center md:items-start gap-1">
          <a href="/" className="flex items-center gap-2">
            <img 
              src="/src/assets/logo.png" 
              alt="Learn to Drive with Gene" 
              className="h-24 md:h-32 w-auto object-contain"
            />
          </a>
          <a href="https://www.learntodrivewithgene.com" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary hover:underline underline-offset-2">
            www.learntodrivewithgene.com
          </a>
        </div>

        <div className="flex flex-col items-center md:items-end gap-2">
          <div className="bg-primary/10 border border-primary/20 px-4 py-2 rounded-xl flex items-center gap-3 hover:bg-primary/15 transition-colors">
            <div className="flex gap-2 text-primary border-r border-primary/20 pr-3">
              <Phone className="w-4 h-4" />
              <MessageSquare className="w-4 h-4" />
            </div>
            <a href="tel:9059281093" className="font-bold text-secondary text-sm md:text-base tracking-wide">
              905.928.1093
            </a>
          </div>
          <p style={{ marginTop: '10px', fontSize: '14px' }} className="text-center md:text-right">
            ⭐ <a 
              href="https://www.google.com/search?q=learn+to+drive+with+gene+toronto" 
              target="_blank" 
              rel="noopener noreferrer" 
              style={{ textDecoration: 'underline', color: '#000' }}
              className="hover:opacity-80 transition-opacity"
            >
              See what students have to say on Google →
            </a>
          </p>
        </div>

      </div>
    </header>
  );
}