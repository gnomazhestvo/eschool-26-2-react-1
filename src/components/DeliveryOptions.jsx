function DeliveryOptions({ delivery, onChange }) {
  const { method } = delivery;

  return (
  <fieldset>
    <legend>Способ получения</legend>
    <label>
      <input
        type="radio"
        name='deliveryMethod'
        checked={method === 'pickup'}
        onChange={() => onChange({ method: 'pickup' })}
      />Самовывоз
    </label>
    <label>
      <input
        type="radio"
        name='deliveryMethod'
        checked={method === 'courier'}
        onChange={() => onChange({ method: 'courier' })}
      />Курьер
    </label>
  </fieldset>
  );
}

export default DeliveryOptions;
