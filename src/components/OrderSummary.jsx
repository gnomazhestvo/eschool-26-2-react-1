function OrderSummary({ booksCount, total }) {
  return (
    <p>
      Книг: {booksCount} шт., сумма: {total} руб.
    </p>
  );
}

export default OrderSummary;