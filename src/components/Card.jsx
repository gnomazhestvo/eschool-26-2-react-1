import './Card.css';

function Card({ title, description, color, children }) {
  return (
    <article className={`card card--${color}`}>
      <h3 className="card__title">{title}</h3>
      <p className="card__description">{description}</p>
      {children && <div className="card__content">{children}</div>}
    </article>
  );
}

export default Card;
