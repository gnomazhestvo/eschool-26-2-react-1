function BookCard({ book, onChange }) {
  const { id, title, author, price, qty, type, cover } = book;

  return (
    <article>
      <h3>{title}</h3>
      <p>{author}</p>
      <p>Цена: {price} руб.</p>
      <p>
        Количество:{' '}
        <button
          type="button"
          onClick={() => onChange({ qty: Math.max(0, qty - 1) })}
        >
          -
        </button>
        {' '}{qty}{' '}
        <button
          type="button"
          onClick={() => onChange({ qty: qty + 1 })}
        >
          +
        </button>
        {' '}шт.
      </p>
      <fieldset>
        <legend>Тип книги</legend>
        <label>
          <input
            type="radio"
            name={`type-${id}`}
            checked={type === 'paper'}
            onChange={() => onChange({ type: 'paper' })}
          />
          Бумажная
        </label>
        <label>
          <input
            type="radio"
            name={`type-${id}`}
            checked={type === 'ebook'}
            onChange={() => onChange({ type: 'ebook' })}
          />
          Электронная
        </label>
      </fieldset>
      {type === 'paper' && (
        <fieldset>
          <legend>Обложка</legend>
          <label>
            <input
              type="radio"
              name={`cover-${id}`}
              checked={cover !== 'hard'}
              onChange={() => onChange({ cover: 'soft' })}
            />
            Мягкая
          </label>
          <label>
            <input
              type="radio"
              name={`cover-${id}`}
              checked={cover === 'hard'}
              onChange={() => onChange({ cover: 'hard' })}
            />
            Твердая
          </label>
        </fieldset>
      )}
    </article>
  );
}

export default BookCard;
