import { useState } from "react";
import OrderSummary from "./OrderSummary";
import BookCard from "./BookCard";
import DeliveryOptions from "./DeliveryOptions";
import { PICKUP_POINTS } from "../data/points";
import GiftSection from "./GiftSection";

const initialBooks = [
  { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
  { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
  { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
];

const getBooksCount = (books) => {
  let booksCount = 0;
  for (const book of books) {
    booksCount += book.qty;
  }
  return booksCount;
};
const getTotal = (books, delivery) => {
  let total = 0;
  for (const book of books) {
    total += (book.price + (book.type === 'paper' && book.cover === 'hard' ? 200 : 0)) * book.qty;
  }
  if (delivery.giftWrap && delivery.method === 'courier') {
    total += 100
  }
  return total;
};

function BookOrder() {
  const [books, setBooks] = useState(initialBooks);
  const [delivery, setDelivery] = useState({
    method: 'pickup',
    address: '',
    giftWrap: false,
    point: PICKUP_POINTS[0]
  });
  const [gift, setGift] = useState({
    isGift: false,
    giftNote: ''
  });

  const handleBookChange = (id, patch) => {
    setBooks(
      books.map(book => book.id === id ? { ...book, ...patch } : book)
    );
  };

  const handleDeliveryChange = (patch) => {
    setDelivery({ ...delivery, ...patch });
  };
  
  const handleGiftChange = (patch) => {
    setGift({ ...gift, ...patch });
  };

  const total = getTotal(books, delivery);
  const booksCount = getBooksCount(books);

  return (
    <section>
      <h2>Заказ книг</h2>
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            <BookCard
              book={book}
              onChange={(patch) => handleBookChange(book.id, patch)}
            />
          </li>
        ))}
      </ul>
      <DeliveryOptions
        delivery={delivery}
        onChange={handleDeliveryChange}
      />
      <GiftSection isGift={gift.isGift} onChange={handleGiftChange} />
      <OrderSummary booksCount={booksCount} total={total} />
    </section>
  );
}

export default BookOrder;