import { useState } from 'react';
import Greeting from './Greeting';
import NameChangeButton from './NameChangeButton';
import Card from './Card';
import './Container.css';

const NAMES = ['Алоказия', 'Бегония', 'Валериана', 'Гардения', 'Диффенбахия'];

const chooseRandomName = (list) => list[Math.floor(Math.random() * list.length)];

function Container() {
  const [name, setName] = useState(() => chooseRandomName(NAMES));
  const [isNameChanged, setIsNameChanged] = useState(false);

  const handleChangeName = () => {
    const namesWithoutCurrentName = NAMES.filter(item => item !== name);
    const newName = chooseRandomName(namesWithoutCurrentName);
    setName(newName);
    setIsNameChanged(true);
  };

  return (
    <section>
      <Greeting name={name} isNameChanged={isNameChanged} />
      <NameChangeButton onNameChange={handleChangeName} />
      <hr></hr>
      <div className="cards">
        <Card
          title="20 000 лье под водой"
          description="Капитан Немо и Наутилус"
          color="blue"
        >
          <ul>
            <li>год - 1870</li>
            <li>главный герой - капитан Немо</li>
          </ul>
        </Card>
        <Card
          title="Вокруг света за 80 дней"
          description="Филеас Фогг выигрывает пари на время"
          color="yellow"
        >
          <p>Фогг выигрывает на день благодаря линии перемены дат.</p>
        </Card>
        <Card
          title="Таинственный остров"
          description="Пятеро беглецов колонизируют необитаемый остров"
          color="green"
        />
        <Card
          title="Дети капитана Гранта"
          description="Поиски пропавшего капитана по 37-й параллели"
          color="red"
        >
          <button type="button">Подробнее</button>
        </Card>
        <Card
          title="С Земли на Луну"
          description="Члены Пушечного клуба строят гигантскую пушку"
          color="blue"
        >
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://ru.wikipedia.org/wiki/С_Земли_на_Луну_прямым_путём_за_97_часов_20_минут"
          >Wiki</a>
        </Card>
        <Card
          title="Путешествие к центру Земли"
          description="Профессор Лиденброк спускается в кратер вулкана"
          color="pink"
        />
      </div>
    </section>
  );
}

export default Container;
