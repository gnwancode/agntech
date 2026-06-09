interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export default function Accordion({ items }: AccordionProps) {
  return (
    <div className="flex flex-col gap-4">
      {items.map((item, idx) => (
        <details key={idx} className="neo-card group">
          <summary className="p-6 flex justify-between items-center gap-4" aria-expanded="false">
            <span className="font-bold text-lg">{item.question}</span>
            <span className="faq-icon text-2xl transition-transform duration-200">+</span>
          </summary>
          <div className="px-6 pb-6 text-base leading-relaxed text-[var(--color-text-muted)]">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
