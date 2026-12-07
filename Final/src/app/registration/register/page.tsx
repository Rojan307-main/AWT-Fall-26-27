"use client";
import { useState } from "react";
import { student, initialCourses, MAX_CREDITS, MAX_SEATS, Course } from "../data";

type CourseRowProps = {
  course: Course;
  onTake: (code: string) => void;
};

function CourseRow({ course, onTake }: CourseRowProps) {
  const seatsLeft = MAX_SEATS - course.enrolled;

  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</td>
      <td>
        {course.enrolled} / {MAX_SEATS}{" "}
        {seatsLeft === 0 ? (
          <span className="reg-full">FULL</span>
        ) : (
          <span className="reg-gray">{seatsLeft} seats left</span>
        )}
      </td>
      <td>
        <button className="reg-btn-blue" onClick={() => onTake(course.code)}>
          Take
        </button>
      </td>
    </tr>
  );
}


type RegisteredListProps = {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
};

function RegisteredList({ registered, totalCredits, onDrop }: RegisteredListProps) {
  return (
    <div className="reg-box">
      <h2 className="reg-heading">Registered Courses</h2>

      {registered.length === 0 ? (
        <p className="reg-gray">No courses registered yet.</p>
      ) : (
        <ul className="reg-list">
          {registered.map((c) => (
            <li key={c.code} className="reg-list-item">
              <span>
                {c.code} - {c.name} ({c.credits} cr)
              </span>
              <button className="reg-btn-red" onClick={() => onDrop(c.code)}>
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="reg-total">
        Total credits: {totalCredits} / {MAX_CREDITS}
      </p>
    </div>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState({ text: "", type: "" });

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    if (registered.some((r) => r.code === code)) {
      setMessage({ text: `You have already taken ${code}.`, type: "error" });
      return;
    }

    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      setMessage({
        text: `Cannot take ${code}. Prerequisite not completed: ${missing}.`,
        type: "error",
      });
      return;
    }

    if (course.enrolled >= MAX_SEATS) {
      setMessage({ text: `${code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`, type: "error" });
      return;
    }

    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    setRegistered([...registered, course]);
    setCourses(
      courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c))
    );
    setMessage({ text: `${code} registered successfully.`, type: "success" });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(
      courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c))
    );
    setMessage({ text: `${code} dropped.`, type: "success" });
  }

  return (
    <div>
      <h1 className="reg-title">Course Registration</h1>

      {message.text !== "" && (
        <p className={message.type === "success" ? "reg-success" : "reg-error"}>
          {message.text}
        </p>
      )}

      <div className="reg-box">
        <table className="reg-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Credits</th>
              <th>Prerequisite</th>
              <th>Seats</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <CourseRow key={c.code} course={c} onTake={handleTake} />
            ))}
          </tbody>
        </table>
      </div>

      <RegisteredList
        registered={registered}
        totalCredits={totalCredits}
        onDrop={handleDrop}
      />
    </div>
  );
}