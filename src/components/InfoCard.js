function InfoCard({ title, value, variant = "default" }) {
  return (
    <article className={`summary-card ${variant}`}>
      <p className="summary-title">{title}</p>
      <strong className="summary-value">{value}</strong>
    </article>
  );
}

export default InfoCard;