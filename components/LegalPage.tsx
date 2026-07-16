type Section = { title: string; paragraphs?: string[]; bullets?: string[] };

export function LegalPage({ intro, sections, title, updated }: { intro: string; sections: Section[]; title: string; updated: string }) {
  return (
    <article className="legal-page">
      <header className="legal-hero">
        <p className="eyebrow">LoopPocket</p>
        <h1>{title}</h1>
        <p className="legal-intro">{intro}</p>
        <p className="updated">{updated}</p>
      </header>
      <div className="legal-content">
        {sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{linkify(paragraph)}</p>)}
            {section.bullets ? <ul>{section.bullets.map((bullet) => <li key={bullet}>{linkify(bullet)}</li>)}</ul> : null}
          </section>
        ))}
      </div>
    </article>
  );
}

function linkify(text: string) {
  const tokens = text.split(/(looppocketapp@gmail\.com|tikwm\.com\/privacy\.html|revenuecat\.com\/privacy|cnil\.fr|apple\.com\/legal\/internet-services\/itunes\/dev\/stdeula\/)/g);
  return tokens.map((token) => {
    if (token === 'looppocketapp@gmail.com') return <a href="mailto:looppocketapp@gmail.com" key={token}>{token}</a>;
    if (token === 'tikwm.com/privacy.html') return <a href="https://www.tikwm.com/privacy.html" key={token} rel="noreferrer" target="_blank">{token}</a>;
    if (token === 'revenuecat.com/privacy') return <a href="https://www.revenuecat.com/privacy/" key={token} rel="noreferrer" target="_blank">{token}</a>;
    if (token === 'cnil.fr') return <a href="https://www.cnil.fr/" key={token} rel="noreferrer" target="_blank">{token}</a>;
    if (token.startsWith('apple.com/')) return <a href={`https://www.${token}`} key={token} rel="noreferrer" target="_blank">{token}</a>;
    return token;
  });
}
