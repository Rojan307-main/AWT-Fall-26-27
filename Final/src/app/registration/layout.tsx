import Link from "next/link";
import "./registration.css";

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="reg-page">
      <nav className="reg-nav">
        <Link href="/registration">Home</Link>
        <Link href="/registration/courses">Courses</Link>
        <Link href="/registration/register">Register</Link>
      </nav>

      <main className="reg-main">{children}</main>
    </div>
  );
}