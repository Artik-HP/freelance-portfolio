"use client";
export default function PrintButton({ children }: { children: React.ReactNode }) {
  return (
    <button className="button no-print" onClick={() => window.print()}>
      {children}
    </button>
  );
}
