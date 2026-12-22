
function Card({ title, value, description }) {
  return (
    <div className="rounded-card border border-border bg-surface p-6 shadow-sm">
      <p className="text-sm font-medium text-text-secondary">
        {title}
      </p>

      <h3 className="mt-3 text-3xl font-bold text-text-primary">
        {value}
      </h3>

      {description && (
        <p className="mt-1 text-sm text-text-secondary">
          {description}
        </p>
      )}
    </div>
  );
}

export default Card;
