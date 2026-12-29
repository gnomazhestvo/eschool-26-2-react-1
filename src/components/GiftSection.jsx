function GiftSection({ giftNote, isGift, onChange }) {
  return (
    <fieldset>
      <legend>Подарок</legend>
      <label>
        <input
          type="checkbox"
          name="gift"
          checked={isGift}
          onChange={(e) => onChange({ isGift: e.target.checked })}
        />{' '}Это подарок{' '}
      </label>
      {isGift && (
        <label>
          Подпись на открытке:{' '}
          <input
            type="text"
            name="giftNote"
            value={giftNote}
            onChange={(e) => onChange({ giftNote: e.target.value })}
          />
        </label>
      )}
    </fieldset>
  );
}

export default GiftSection;
