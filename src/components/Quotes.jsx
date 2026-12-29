import { useEffect, useState } from 'react';
import QuoteCard from './QuoteCard';
import CategorySelect from './CategorySelect';

function Quotes() {
  const [quote, setQuote] = useState(null);
  const [status, setStatus] = useState('loading');
  const [requestId, setRequestId] = useState(0);
  const [category, setCategory] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    let url;
    if (requestId === 0) {
      url = '/api/quoteoftheday';
    } else if (category === '') {
      url = '/api/randomquotes';
    } else {
      url = `/api/randomquotes?categories=${category}`;
    }
    const load = async () => {
      try {
        const response = await fetch(url, {signal: controller.signal});
        if (!response.ok) {
          throw new Error(`Ошибка ${response.status}`);
        }
        const data = await response.json();

        setQuote(data[0]);
        setStatus('ready');
      } catch (error) {
        if (error.name === 'AbortError') return;
        setStatus('error');
      }
    };
    load();
    return () => controller.abort();
  }, [requestId, category]);

  const handleRandomQuoteClick = () => {
    setCategory('');
    setRequestId((r) => r + 1);
    setStatus('loading');
  };

  const handleRetryQuoteClick = () => {
    setRequestId((r) => r + 1);
    setStatus('loading');
  }

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
    setRequestId((r) => r + 1);
    setStatus('loading');
  };

  return (
    <>
      <h3>Цитата</h3>
      <CategorySelect value={category} onChange={handleCategoryChange} />
      {status === 'error' && (
        <>
          <p>Не удалось загрузить цитату...</p>
          <button type="button" onClick={handleRetryQuoteClick}>Повторить</button>
        </>
      )}
      {status === 'loading' && (
        <p>Загрузка...</p>
      )}
      {status === 'ready' && (
          <QuoteCard quote={quote} />
      )}
      <button type="button" onClick={handleRandomQuoteClick}>
        Получить случайную цитату
      </button>
    </>
  );
}

export default Quotes;
