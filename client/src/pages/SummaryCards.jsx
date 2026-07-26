import "./TeacherMonitoring.css";

function SummaryCards({ title, value, color }) {
  return (
    <div
      className="summary-card"
      style={{
        borderTop: `6px solid ${color}`,
      }}
    >
      <h3>{title}</h3>

      <h1>{value}</h1>
    </div>
  );
}

export default SummaryCards;