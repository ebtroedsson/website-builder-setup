export interface ArticleBodySection {
  heading: string;
  paragraphs: string[];
}

export function ArticleBody({ sections }: { sections: ArticleBodySection[] }) {
  return (
    <div className="space-y-10">
      {sections.map((section) => (
        <div key={section.heading}>
          <h2 className="font-display text-xl md:text-2xl font-bold text-navy">{section.heading}</h2>
          <div className="mt-3 space-y-4 text-muted leading-relaxed">
            {section.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
