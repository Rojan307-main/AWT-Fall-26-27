import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function HomePage() {
  return (
    <div className="reg-box">
      <h1 className="reg-title">Welcome, {student.name}</h1>
      <p>Student ID: {student.id}</p>
      <p>Completed courses: {student.completed.join(", ")}</p>

      <h2 className="reg-heading">Registration Rules</h2>
      <ol className="reg-rules">
        <li>You cannot take the same course twice.</li>
        <li>You must complete the prerequisite first.</li>
        <li>The course must have a free seat (max {MAX_SEATS}).</li>
        <li>Total credits cannot be more than {MAX_CREDITS}.</li>
      </ol>

      <Link href="/registration/register" className="reg-start-link">
        Start Registration
      </Link>
    </div>
  );
}