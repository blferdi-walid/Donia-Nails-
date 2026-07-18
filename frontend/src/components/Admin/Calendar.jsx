import React from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import axios from "axios";

const localizer = momentLocalizer(moment);

class CustomCalendar extends React.Component {
  state = {
    appointments: [],
  };

  componentDidMount() {
    this.fetchAppointments();
  }

  async fetchAppointments() {
    try {
      const res = await axios.get("http://localhost:4000/api/appointments");
      const appointments = res.data.map((appt) => {
        // Combine date + time fields into a JS Date
        const start = moment(`${appt.user} ${appt.start}`, "YYYY-MM-DD HH:mm").toDate();
        const end = moment(`${appt.date} ${appt.end}`, "YYYY-MM-DD HH:mm").toDate();

        return {
          id: appt.id,
          title: `${appt.user} — ${moment(start).format("HH:mm")} to ${moment(end).format("HH:mm")}`,
          start,
          end,
          color: "#0000ff",
          allDay: false, // 👈 important
        };
      });

      this.setState({ appointments });
    } catch (error) {
      console.error("Error fetching appointments:", error);
    }
  }

  render() {
    const { appointments } = this.state;

    return (
      <div className="p-5 bg-white rounded-lg shadow-md">
        <Calendar
          localizer={localizer}
          events={appointments}
          startAccessor="start"
          endAccessor="end"
          views={["month", "week", "day", "agenda"]}
          defaultView="week"
          step={15} // 👈 15-minute slots
          timeslots={4} // 👈 4 per hour (15-min each)
          style={{ height: 700 }}
          eventPropGetter={(event) => ({
            style: { backgroundColor: event.color },
          })}
        />
      </div>
    );
  }
}

export default CustomCalendar;
