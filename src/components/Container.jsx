import { useState } from 'react';
import Greeting from './Greeting';
import NameChangeButton from './NameChangeButton';

const NAMES = ['Алексей', 'Борис', 'Валерий', 'Григорий', 'Димон'];

const chooseRandomName = (list) => list[Math.floor(Math.random() * list.length)];
const randomName = chooseRandomName(NAMES);

function Container() {
  const [name, setName] = useState(randomName);
  const [isNameChanged, setIsNameChanged] = useState(false);

  const handleChangeName = () => {
    const namesWithoutCurrentName = NAMES.filter(newName => newName !== name);
    const newName = chooseRandomName(namesWithoutCurrentName);
    setName(newName);
    setIsNameChanged(true);
  }

  return(
    <section>
      <Greeting name={name} isNameChanged={isNameChanged} />
      <NameChangeButton onNameChange={handleChangeName} />
    </section>
  )
};

export default Container;