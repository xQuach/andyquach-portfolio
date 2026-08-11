export default function Figs({ items }: { items: string[] }) {
  return (
    <div className="project-figs">
      {items.map((t) => (
        <span className="fig" key={t}>
          {t}
        </span>
      ))}
    </div>
  );
}
