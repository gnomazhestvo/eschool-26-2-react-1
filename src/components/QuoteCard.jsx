function QuoteCard({ quote }) {
  return(
    <>
      <p>{quote.author}</p>
      <p>{quote.quote}</p>
    </>
  );
}

export default QuoteCard;
