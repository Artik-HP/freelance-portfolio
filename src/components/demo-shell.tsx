import Link from "next/link";
export default function DemoShell({
  title,
  children,
  theme = "",
}: {
  title: string;
  children: React.ReactNode;
  theme?: string;
}) {
  return (
    <main className={"demo-shell " + theme}>
      <div className="demo-top">
        <Link href="/">← В портфолио</Link>
        <span>Демонстрационный проект</span>
      </div>
      <h1>{title}</h1>
      {children}
    </main>
  );
}
