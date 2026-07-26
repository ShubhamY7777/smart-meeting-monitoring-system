import "./TeacherMonitoring.css";

function NotificationPanel({ events }) {

  return (

    <div className="notification-panel">

      <h2>Recent Alerts</h2>

      {events.slice(0,5).map((event)=>(
        <div
          key={event._id}
          className="alert"
        >

          <b>{event.participantName}</b>

          <br/>

          {event.eventType}

        </div>
      ))}

    </div>

  );

}

export default NotificationPanel;