import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [people, setPeople] = useState([]);
  const [name, setName] = useState("");
  const [hourlyCost, setHourlyCost] = useState("");
  const [minutes, setMinutes] = useState("");
  const [agenda, setAgenda] = useState("");
  const [savedMeetings, setSavedMeetings] = useState([]);

  useEffect(() => {
    fetchMeetings();
  }, []);

  const fetchMeetings = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/meetings"
      );

      const data = await response.json();

      setSavedMeetings(data);

    } catch (error) {

      console.log(error);
    }
  };

  const addPerson = () => {

    if (
      name.trim() === "" ||
      hourlyCost <= 0
    ) {

      alert(
        "Enter valid name and hourly cost"
      );

      return;
    }

    const newPerson = {

      id: Date.now(),

      name,

      hourlyCost: Number(hourlyCost),
    };

    setPeople([...people, newPerson]);

    setName("");

    setHourlyCost("");
  };

  const removePerson = (id) => {

    const updated = people.filter(
      (person) => person.id !== id
    );

    setPeople(updated);
  };

  const totalCost = people.reduce(
    (total, person) => {

      return total +
        (person.hourlyCost / 60) *
        minutes;

    }, 0
  );

  const isFormValid = () => {

    return (

      people.length > 0 &&

      minutes > 0 &&

      agenda.trim() !== ""
    );
  };

  const getMeetingScore = () => {

    let score = 100;

    if (totalCost > 5000) {
      score -= 40;
    }

    if (
      agenda.trim().split(" ").length < 3
    ) {
      score -= 30;
    }

    if (people.length > 8) {
      score -= 20;
    }

    if (minutes > 60) {
      score -= 10;
    }

    return score;
  };

  const saveMeeting = async () => {

    if (!isFormValid()) {

      alert(
        "Please complete all fields"
      );

      return;
    }

    const meetingData = {

      agenda,

      totalCost,

      participants: people.length,

      duration: minutes,
    };

    try {

      const response = await fetch(
        "http://localhost:5000/api/meetings/save",
        {

          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(
            meetingData
          ),
        }
      );

      await response.json();

      fetchMeetings();

      alert("Meeting Saved");

    } catch (error) {

      console.log(error);
    }
  };

  const deleteMeeting = async (id) => {

    try {

      await fetch(
        `http://localhost:5000/api/meetings/${id}`,
        {
          method: "DELETE",
        }
      );

      fetchMeetings();

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="container">

      <h1>
        💼 Meeting Cost Calculator
      </h1>

      <div className="section">

        <h2>Add Participant</h2>

        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="number"
          min="1"
          placeholder="Hourly Cost"
          value={hourlyCost}
          onChange={(e) =>
            setHourlyCost(e.target.value)
          }
        />

        <button onClick={addPerson}>
          Add Person
        </button>

      </div>

      <div className="section">

        <h2>Meeting Duration</h2>

        <input
          type="number"
          min="1"
          placeholder="Enter duration in minutes"
          value={minutes}
          onChange={(e) =>
            setMinutes(e.target.value)
          }
        />

        <h2 style={{ marginTop: "20px" }}>
          Meeting Agenda
        </h2>

        <input
          type="text"
          placeholder="Enter meeting agenda"
          value={agenda}
          onChange={(e) =>
            setAgenda(e.target.value)
          }
        />

      </div>

      <div className="section">

        <h2>
          Participants ({people.length})
        </h2>

        {people.map((person) => (

          <div
            className="person"
            key={person.id}
          >

            <span>
              {person.name}
              {" "}
              - ₹{person.hourlyCost}/hr
            </span>

            <button
              onClick={() =>
                removePerson(person.id)
              }
            >
              Remove
            </button>

          </div>
        ))}

      </div>

      {isFormValid() && (

        <div className="section">

          <h2>Total Meeting Cost</h2>

          <h3 className="total-cost">
            ₹ {totalCost.toFixed(2)}
          </h3>

        </div>
      )}

      {isFormValid() && (

        <div className="section">

          <div className="recommendation-box">

            <h2>Meeting Analysis</h2>

            <div className="score-circle">
              {getMeetingScore()}%
            </div>

            <select
              className="status-dropdown"
            >

              {getMeetingScore() >= 80 && (
                <option>
                  ✅ Highly Recommended
                </option>
              )}

              {getMeetingScore() >= 50 &&
                getMeetingScore() < 80 && (
                <option>
                  ⚠️ Moderately Worth It
                </option>
              )}

              {getMeetingScore() < 50 && (
                <option>
                  ❌ Not Recommended
                </option>
              )}

            </select>

            <p className="analysis-text">
              Estimated Cost:
              ₹ {totalCost.toFixed(2)}
            </p>

            <p className="analysis-text">
              Participants:
              {" "}
              {people.length}
            </p>

          </div>

        </div>
      )}

      <div className="section">

        <button onClick={saveMeeting}>
          Save Meeting
        </button>

      </div>

      <div className="section">

        <h2>Past Meetings</h2>

        {savedMeetings.map(
          (meeting) => (

          <div
            key={meeting._id}
            className="meeting"
          >

            <div>

              <p>
                <strong>Agenda:</strong>
                {" "}
                {meeting.agenda}
              </p>

              <p>
                <strong>Cost:</strong>
                {" "}
                ₹{meeting.totalCost}
              </p>

              <p>
                <strong>Duration:</strong>
                {" "}
                {meeting.duration} mins
              </p>

            </div>

            <button
              onClick={() =>
                deleteMeeting(meeting._id)
              }
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default App;