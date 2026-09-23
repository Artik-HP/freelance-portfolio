import Link from "next/link";
export default function DemoShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <main className="demo-shell">
      <div className="demo-top">
        <Link href="/">← В портфолио</Link>
        <span>Демонстрационный проект</span>
      </div>
      <h1>{title}</h1>
      {children}
    </main>
  );
}
