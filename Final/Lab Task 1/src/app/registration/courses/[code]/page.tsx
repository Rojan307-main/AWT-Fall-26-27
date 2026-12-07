import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export const instant = false;

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <div className="reg-box">
      <h1 className="reg-title">
        {course.code} - {course.name}
      </h1>

      <p>Credits: {course.credits}</p>
      <p>
        Prerequisite: {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}
      </p>
      <p>
        Seats: {course.enrolled} / {MAX_SEATS}{" "}
        {course.enrolled === MAX_SEATS && <span className="reg-full">FULL</span>}
      </p>

      {missing ? (
        <p className="reg-red-text">Not eligible: missing {missing}</p>
      ) : (
        <p className="reg-green-text">Eligible</p>
      )}

      <Link href="/registration/courses" className="reg-link">
        Back to courses
      </Link>
    </div>
  );
}