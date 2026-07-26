import "./TeacherMonitoring.css";

function StudentCard({ student }) {
  return (
    <div className="student-card">

      <div className="student-header">

        <h3>{student.participantName}</h3>

        <span className={`status ${student.eventType}`}>
          {student.eventType}
        </span>

      </div>

      <p>

        <b>Email :</b>

        {student.participantEmail}

      </p>

      <p>

        <b>Confidence :</b>

        {student.confidence}

      </p>

      <p>

        <b>Duration :</b>

        {student.duration}s

      </p>

      <p>

        <b>Time :</b>

        {new Date(student.createdAt).toLocaleTimeString()}

      </p>

    </div>
  );
}

export default StudentCard;