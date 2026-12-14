import type { ReactNode } from "react";
import s from "./LegalPage.module.css";

/** Shared shell for the privacy policy and terms pages. */
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <main className={s.page}>
      <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`} className={s.back}>
        ← Sibo Diary
      </a>
      <h1>{title}</h1>
      <p className={s.updated}>Ostatnia aktualizacja: {updated}</p>
      {children}
    </main>
  );
}
