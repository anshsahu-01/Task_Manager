function StatsPanel({ label, value, accent }) {
  return (
    <div className="stat-card">
      <div className={`stat-accent ${accent}`} />
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
    </div>
  );
}

export default StatsPanel;
