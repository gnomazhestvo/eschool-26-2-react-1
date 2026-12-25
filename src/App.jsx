import './App.css';
import BookOrder from './components/BookOrder';
import CardsControlled from './components/CardsControlled';
import CardsUncontrolled from './components/CardsUncontrolled';
import Container from './components/Container';
import Header from './components/Header';
import Timer from './components/Timer';

function App() {
  return (
    <>
      <Header />
      <Container />
      <hr />
      <BookOrder />
      <hr />
      <CardsControlled />
      <hr />
      <CardsUncontrolled />
      <hr />
      <Timer />
    </>
  );
}

export default App;
