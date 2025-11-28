import { useState } from "react";

function CourseList() {
  const [courses, setCourses] = useState([
    "Java Programming",
    "Web Development",
    "Python Basics",
    "Database Systems",
    "Computer Networks"
  ]);

  const [dragIndex, setDragIndex] = useState(null);

  const onDragStart = (i) => setDragIndex(i);

  const onDrop = (i) => {
    if (i === dragIndex) return;
    const arr = [...courses];
    const item = arr.splice(dragIndex, 1)[0];
    arr.splice(i, 0, item);
    setCourses(arr);
  };

  return (
    <div style={{ margin: 20 }}>
      <h2>Course List</h2>

      <ul style={{ width: 250, padding: 0, listStyle: "none" }}>
        {courses.map((c, i) => (
          <li
            key={c}
            draggable
            onDragStart={() => onDragStart(i)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => onDrop(i)}
            style={{
              padding: 10,
              margin: 5,
              background: "#ddd",
              cursor: "grab",
            }}
          >
            {c}
          </li>
        ))}
      </ul>

      <h3>Updated Order:</h3>
      <p>{courses.join(" → ")}</p>
    </div>
  );
}

export default CourseList;
