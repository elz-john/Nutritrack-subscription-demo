export default function StatCard({ label, value, unit, icon, tone = 'green' }) {
  return (
    <article className={`stat-card ${tone}`}>
      <div className="stat-top"><span>{label}</span><span className="stat-icon">{icon}</span></div>
      <div className="stat-value">{value}<small> {unit}</small></div>
    </article>
  );
}
