function QuoteCard({ quote }) {
  return (
    <>
      <p>{quote.quote}</p>
      <p>{quote.author}</p>
    </>
  );
}

export default QuoteCard;
