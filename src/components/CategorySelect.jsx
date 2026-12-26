const CATEGORIES = [
  {type: 'wisdom', name: 'мудрость'},
  {type: 'life', name: 'о жизни'},
  {type: 'love', name: 'о любви'},
  {type: 'humor', name: 'юмор'},
  {type: 'success', name: 'об успехе'},
  {type: 'courage', name: 'о смелости'}
];

function CategorySelect({ value, onChange }) {
  return(
    <>
      <label>Категория: {' '}
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value={''}>случайная</option>
          {CATEGORIES.map(({type, name}) => (
            <option key={type} value={type}>{name}</option>
          ))}
        </select>
      </label>
    </>
  );
}

export default CategorySelect;
