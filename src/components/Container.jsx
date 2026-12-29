import { useState } from 'react';
import Greeting from './Greeting';
import NameChangeButton from './NameChangeButton';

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
    </section>
  );
}

export default Container;
