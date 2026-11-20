/**
 * The hairline-ruled list used for service inclusions and capabilities.
 * Pass `numbered` for a real sequence, which renders an ordered list.
 */
export default function RuledList({ items, columns = 'capabilities', numbered = false }) {
  const Wrapper = numbered ? 'ol' : 'div';
  const Item = numbered ? 'li' : 'div';

  return (
    <Wrapper className={`grid grid--${columns}`}>
      {items.map((item, i) => (
        <Item className="ruled" key={item.title}>
          {numbered && <span className="step__num">{String(i + 1).padStart(2, '0')}</span>}
          <h3 className="item-title">{item.title}</h3>
          <p className="body--sm">{item.text}</p>
        </Item>
      ))}
    </Wrapper>
  );
}
