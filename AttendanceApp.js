import React, { useReducer } from "react";

const initialStudents = [
  { id: 1, name: "Ravi", status: "Absent" },
  { id: 2, name: "Sita", status: "Absent" },
  { id: 3, name: "Kiran", status: "Absent" },
];

function reducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map((student) =>
        student.id === action.id ? { ...student, status: "Present" } : student
      );

    case "MARK_ABSENT":
      return state.map((student) =>
        student.id === action.id ? { ...student, status: "Absent" } : student
      );

    case "RESET":
      return initialStudents;

    default:
      return state;
  }
}

export default function AttendanceApp() {
  const [students, dispatch] = useReducer(reducer, initialStudents);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Classroom Attendance</h2>

      {students.map((student) => (
        <div key={student.id} style={{ marginBottom: "10px" }}>
          <strong>{student.name}</strong> — {student.status}
          <br />
          <button
            onClick={() => dispatch({ type: "MARK_PRESENT", id: student.id })}
            style={{ marginRight: "5px" }}
          >
            Present
          </button>

          <button
            onClick={() => dispatch({ type: "MARK_ABSENT", id: student.id })}
          >
            Absent
          </button>
        </div>
      ))}

      <button
        onClick={() => dispatch({ type: "RESET" })}
        style={{ marginTop: "20px", padding: "6px 12px" }}
      >
        Reset Attendance
      </button>

      <h3>Final Attendance</h3>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Attendance</th>
          </tr>
        </thead>
        <tbody>
          {students.map((stu) => (
            <tr key={stu.id}>
              <td>{stu.name}</td>
              <td>{stu.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
