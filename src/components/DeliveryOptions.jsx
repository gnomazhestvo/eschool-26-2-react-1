import { PICKUP_POINTS } from "../data/points";

function DeliveryOptions({ delivery, onChange }) {
  const { address, giftWrap, method, point } = delivery;

  return (
    <fieldset>
      <legend>Способ получения</legend>
      <label>
        <input
          type="radio"
          name='deliveryMethod'
          checked={method === 'pickup'}
          onChange={() => onChange({ method: 'pickup' })}
        />{' '}Самовывоз
      </label>
      <label>
        <input
          type="radio"
          name="deliveryMethod"
          checked={method === 'courier'}
          onChange={() => onChange({ method: 'courier' })}
        />{' '}Курьер
      </label>
      <hr></hr>
      {method === 'courier' && (
        <>
          <label>
            Адрес{' '}
            <input
              type="text"
              name="deliveryAddress"
              value={address}
              onChange={(e) => onChange({ address: e.target.value })}
            />
          </label>
          <label>
            <input
              type="checkbox"
              name="deliveryGiftWrap"
              checked={giftWrap}
              onChange={(e) => onChange({ giftWrap: e.target.checked })}
            />
            Подарочная упаковка (+100 руб.)
          </label>
        </>
      )}
      {method === 'pickup' && (
        <label>Пункт выдачи{' '}
          <select
            value={point}
            onChange={(e) => onChange({ point: e.target.value })}
          >
            {PICKUP_POINTS.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>
      )}
    </fieldset>
  );
}

export default DeliveryOptions;
