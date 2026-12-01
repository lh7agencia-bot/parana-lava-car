import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem } from '../data/businessData';

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-white overflow-hidden">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const panelId = `${item.id}-panel`;
        const buttonId = `${item.id}-button`;

        return (
          <div key={item.id} className="transition-colors">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="w-full flex items-center justify-between gap-4 px-5 sm:px-7 py-5 text-left hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B3D91]"
              >
                <span className="flex items-baseline gap-3 text-base sm:text-lg font-semibold text-[#1A1D23]">
                  <span className="font-mono text-xs tabular-nums text-[#0B3D91] shrink-0">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{item.question}</span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#4A4A4A] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#0B3D91]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-5 sm:px-7 pb-6 pt-0"
            >
              <p className="text-sm sm:text-base text-[#4A4A4A] leading-relaxed pl-7 sm:pl-8">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
