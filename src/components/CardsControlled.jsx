import { useState, useRef } from "react";
import { CARDS } from "../data/cards";
import CardList from "./CardList";

const filterCards = (cards, queryWord) => {
  return cards.filter(
    card => card.title.toLowerCase().includes(queryWord.toLowerCase())
    || card.description.toLowerCase().includes(queryWord.toLowerCase())
  );
};

function CardsControlled() {
  const [query, setQuery] = useState('');

  const filteredCards = filterCards(CARDS, query);

  const inputRef = useRef(null);

  return (
    <>
      <h3>Поиск по книгам</h3>
      <label>Поиск: {' '}
        <input
          ref={inputRef}
          type="text"
          name="searchBooksControlled"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      {' '}
      <button
        type="button"
        onClick={() => {
          setQuery('');
          inputRef.current.focus();
        }}
      >Очистить</button>
      {filteredCards.length === 0 ?
      <p>Ничего не найдено</p> : <CardList cards={filteredCards} />}
    </>
  );
}

export default CardsControlled;
