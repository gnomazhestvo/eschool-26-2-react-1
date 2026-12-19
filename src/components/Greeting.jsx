function Greeting({ name, isNameChanged }) {
  let message;
  if (isNameChanged) {
    message = `Привет, у тебя поменялось имя, теперь ты ${name}!`;
  } else {
    message = `Привет, ${name}!`;
  }
  return <p>{message}</p>;
}

export default Greeting;
