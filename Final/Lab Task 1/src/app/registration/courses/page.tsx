import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <div className="reg-box">
      <h1 className="reg-title">Offered Courses</h1>

      <table className="reg-table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
          </tr>
        </thead>
        <tbody>
          {initialCourses.map((c) => (
            <tr key={c.code}>
              <td>
                <Link
                  href={`/registration/courses/${c.code.replace(" ", "-")}`}
                  className="reg-link"
                >
                  {c.code}
                </Link>
              </td>
              <td>{c.name}</td>
              <td>{c.credits}</td>
              <td>{c.prereq.length === 0 ? "None" : c.prereq.join(", ")}</td>
              <td>
                {c.enrolled} / {MAX_SEATS}{" "}
                {c.enrolled === MAX_SEATS && (
                  <span className="reg-full">FULL</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}