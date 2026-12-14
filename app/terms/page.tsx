import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Regulamin — Sibo Diary",
};

const MAIL = "mrjesio@gmail.com";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Terms() {
  return (
    <LegalPage title="Regulamin" updated="14 grudnia 2026">
      <h2>1. Postanowienia ogólne</h2>
      <p>
        Regulamin określa zasady korzystania z aplikacji Sibo Diary.
        Usługodawcą jest Michał Jeszko, kontakt:{" "}
        <a href={`mailto:${MAIL}`}>{MAIL}</a>. Korzystając z aplikacji,
        akceptujesz regulamin oraz{" "}
        <a href={`${base}/privacy/`}>politykę prywatności</a>.
      </p>

      <h2>2. To nie jest porada medyczna</h2>
      <p>
        Sibo Diary służy do prowadzenia dziennika i porządkowania informacji.
        Nie diagnozuje, nie leczy i nie zastępuje lekarza ani dietetyka.
        Informacje o produktach FODMAP i przepisy mają charakter ogólny. Przed
        zmianą diety lub leczenia skonsultuj się ze specjalistą.
      </p>

      <h2>3. Konto</h2>
      <p>
        Do korzystania z aplikacji potrzebne jest konto. Odpowiadasz za
        poufność danych logowania. Konto możesz w każdej chwili usunąć w
        aplikacji (Więcej → Twój profil → Usuń konto).
      </p>

      <h2>4. Plany i subskrypcje</h2>
      <ul>
        <li>
          Plan Free jest bezpłatny. Plany Standard i Premium są płatnymi
          subskrypcjami miesięcznymi lub rocznymi. Aktualne ceny i zakres
          planów są widoczne w aplikacji przed zakupem.
        </li>
        <li>
          Płatność pobiera Apple (App Store) lub Google (Google Play) przy
          potwierdzeniu zakupu.
        </li>
        <li>
          Subskrypcja odnawia się automatycznie, jeśli nie wyłączysz
          odnowienia co najmniej 24 godziny przed końcem bieżącego okresu.
          Opłata za kolejny okres jest pobierana w ciągu 24 godzin przed jego
          rozpoczęciem.
        </li>
        <li>
          Subskrypcją zarządzasz i anulujesz ją w ustawieniach konta App Store
          lub Google Play. Anulowanie działa od końca opłaconego okresu.
        </li>
        <li>
          Jeśli oferta obejmuje bezpłatny okres próbny, niewykorzystana część
          okresu próbnego przepada po zakupie subskrypcji.
        </li>
        <li>
          Zwroty obsługuje Apple lub Google zgodnie ze swoimi zasadami.
        </li>
      </ul>

      <h2>5. Zasady korzystania</h2>
      <p>
        Nie wolno używać aplikacji niezgodnie z prawem, próbować obchodzić
        zabezpieczeń ani zakłócać jej działania. Treści w aplikacji (przepisy,
        opisy, grafiki) są chronione prawem autorskim i służą wyłącznie do
        użytku osobistego.
      </p>

      <h2>6. Odpowiedzialność</h2>
      <p>
        Dokładamy starań, żeby aplikacja działała poprawnie, ale nie
        gwarantujemy jej nieprzerwanej dostępności. Nie odpowiadamy za decyzje
        zdrowotne podjęte wyłącznie na podstawie aplikacji. Nie ogranicza to
        Twoich praw jako konsumenta wynikających z bezwzględnie obowiązujących
        przepisów.
      </p>

      <h2>7. Reklamacje</h2>
      <p>
        Reklamacje dotyczące działania aplikacji wyślij na{" "}
        <a href={`mailto:${MAIL}`}>{MAIL}</a>. Odpowiemy w ciągu 14 dni.
      </p>

      <h2>8. Zmiany i prawo właściwe</h2>
      <p>
        O istotnych zmianach regulaminu poinformujemy w aplikacji. Regulamin
        podlega prawu polskiemu. Konsument może skorzystać z pozasądowych
        sposobów rozwiązywania sporów, np. platformy ODR Komisji Europejskiej.
      </p>
    </LegalPage>
  );
}
