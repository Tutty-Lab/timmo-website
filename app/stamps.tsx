export function Stamps({ count }: { count: number }) {
  return (
    <div className="stamps" aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <i key={i} className={i < count ? "filled" : ""} />
      ))}
    </div>
  );
}
