"use client";

import { useState } from "react";

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export default function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="flex flex-col gap-4">
      {items.map((item, idx) => (
        <div key={idx} className="neo-card overflow-hidden">
          <button
            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            className="w-full text-left p-6 flex justify-between items-center gap-4"
          >
            <span className="font-bold text-lg">{item.question}</span>
            <span className={`text-2xl transition-transform duration-200 ${openIndex === idx ? "rotate-45" : ""}`}>
              +
            </span>
          </button>
          {openIndex === idx && (
            <div className="px-6 pb-6 text-base leading-relaxed text-[var(--color-text)]/80">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
