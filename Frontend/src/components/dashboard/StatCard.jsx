export default function StatCard({ label, value }) {
  return (
    <div className="pg-card pg-stat">
      <p className="pg-stat-label">{label}</p>
      <p className="pg-stat-value">{value}</p>
    </div>
  );
}
