"use client";
import { useState, useEffect } from "react";
import "./basic.css";

// component and JSX
function Header() {
  return <h1>Welcome to React world</h1>;
}

// props
function CourseCard({
  name,
  students,
  onAddStudent,
}: {
  name: string;
  students: number;
  onAddStudent: () => void;
}) {
  return (
    <div>
      <h3>{name}</h3>
      <p>{students} students</p>
      {students >= 40 && <p>Popular Course</p>}
      <button onClick={onAddStudent}>+1 student</button>
    </div>
  );
}

// state + event
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h3>Counter: {count}</h3>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count - 1)}>-1</button>
      <button onClick={() => setCount(0)}>Reset</button>
      <p>{count >= 0 ? "Positive" : "Negative"}</p>
    </div>
  );
}

function CourseList() {
  const [courses, setCourses] = useState([
    { id: 1, name: "AWT", students: 40 },
    { id: 2, name: "WT", students: 39 },
  ]);

  const [newName, setNewName] = useState("");
  const [show, setShow] = useState(true);

  // useEffect: show course count in the browser tab title
  useEffect(() => {
    document.title = "Courses: " + courses.length;
  }, [courses]);

  function addCourse() {
    if (newName.trim() === "") return;

    setCourses([...courses, { id: Date.now(), name: newName.trim(), students: 0 }]);
    setNewName("");
  }

  function addStudent(id: number) {
    setCourses(
      courses.map((c) =>
        c.id === id ? { ...c, students: c.students + 1 } : c
      )
    );
  }

  return (
    <div>
      <h2>Courses ({courses.length})</h2>
      <input
        value={newName}
        onChange={(e) => setNewName(e.target.value)}
        placeholder="New course name"
      />
      <button onClick={addCourse}>Add</button>
      <button onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
      {show &&
        courses.map((c) => (
          <CourseCard
            key={c.id}
            name={c.name}
            students={c.students}
            onAddStudent={() => addStudent(c.id)}
          />
        ))}
    </div>
  );
}

export default function ReactBasicPage() {
  return (
    <main>
      <Header />
      <Counter />
      <CourseList />
    </main>
  );
}