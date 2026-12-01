/**
 * Splitst tekst in gemaskeerde woorden (of letters) voor GSAP-animaties.
 * `*woord*` wordt serif-cursief. Screenreaders krijgen de gewone zin.
 */
export function parseRich(text) {
  const words = [];
  text.split(/(\*[^*]+\*)/g).forEach((chunk) => {
    const italic = chunk.startsWith('*') && chunk.endsWith('*');
    chunk
      .replace(/\*/g, '')
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w) => words.push({ text: w, italic }));
  });
  return words;
}

export default function SplitText({ text, as: Tag = 'span', className = '', by = 'word', ...rest }) {
  const plain = text.replace(/\*/g, '');
  const words = parseRich(text);

  return (
    <Tag className={className} {...rest}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            {by === 'char' ? (
              <span className="split-word" style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
                {[...w.text].map((c, j) => (
                  <span className="split-mask" key={j}>
                    <span className={`split-inner${w.italic ? ' serif' : ''}`}>{c}</span>
                  </span>
                ))}
              </span>
            ) : (
              <span className="split-mask">
                <span className={`split-inner${w.italic ? ' serif' : ''}`}>{w.text}</span>
              </span>
            )}
            {i < words.length - 1 ? ' ' : null}
          </span>
        ))}
      </span>
    </Tag>
  );
}
