import './App.css';
import BookOrder from './components/BookOrder';
import CardsControlled from './components/CardsControlled';
import Container from './components/Container';
import Header from './components/Header';

function App() {
  return (
    <>
      <Header />
      <Container />
      <hr />
      <BookOrder />
      <hr />
      <CardsControlled />
    </>
  );
}

export default App;
