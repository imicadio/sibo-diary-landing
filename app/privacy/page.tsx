import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Polityka prywatności — Sibo Diary",
};

const MAIL = "mrjesio@gmail.com";

export default function Privacy() {
  return (
    <LegalPage title="Polityka prywatności" updated="14 grudnia 2026">
      <p>
        Ta polityka opisuje, jakie dane zbiera aplikacja Sibo Diary (iOS i
        Android), po co i jak możesz nimi zarządzać.
      </p>

      <h2>1. Administrator danych</h2>
      <p>
        Administratorem danych jest Michał Jeszko. Kontakt we wszystkich
        sprawach dotyczących danych: <a href={`mailto:${MAIL}`}>{MAIL}</a>.
      </p>

      <h2>2. Jakie dane zbieramy</h2>
      <ul>
        <li>
          <strong>Konto:</strong> adres e-mail oraz identyfikator konta Apple
          lub Google, jeśli logujesz się przez te usługi.
        </li>
        <li>
          <strong>Dziennik zdrowia:</strong> wpisy, które sam dodajesz:
          objawy, wypróżnienia (skala Bristol), posiłki i plan posiłków, leki i
          suplementy, woda, notatki.
        </li>
        <li>
          <strong>Apple Zdrowie / Health Connect:</strong> za Twoją zgodą
          aplikacja odczytuje kroki i sen. Nic nie zapisuje w tych usługach.
          Dane z Apple Zdrowie nie są wykorzystywane do reklam ani
          sprzedawane.
        </li>
        <li>
          <strong>Notatki głosowe:</strong> mowa jest zamieniana na tekst przez
          systemowe rozpoznawanie mowy telefonu (Apple lub Google). Sam tekst
          jest wysyłany do modelu AI (Anthropic Claude, przez dostawcę API
          kie.ai), żeby rozpisać go na wpisy w dzienniku. Nagrania audio nie są
          przez nas przechowywane.
        </li>
        <li>
          <strong>Subskrypcje:</strong> status subskrypcji i historia zakupów.
          Płatności obsługuje Apple lub Google; nie mamy dostępu do danych
          karty.
        </li>
      </ul>
      <p>
        Aplikacja nie zawiera reklam ani narzędzi śledzących i nie sprzedaje
        danych.
      </p>

      <h2>3. Cel i podstawa prawna</h2>
      <ul>
        <li>
          Prowadzenie konta i dziennika, synchronizacja między urządzeniami,
          raporty – wykonanie umowy (art. 6 ust. 1 lit. b RODO).
        </li>
        <li>
          Dane o zdrowiu – Twoja wyraźna zgoda (art. 9 ust. 2 lit. a RODO),
          którą wyrażasz, dodając wpisy i włączając odczyt z Apple Zdrowie lub
          Health Connect. Zgodę możesz wycofać w każdej chwili, usuwając wpisy
          lub konto.
        </li>
        <li>
          Obsługa subskrypcji i rozliczeń – wykonanie umowy i obowiązki
          prawne (art. 6 ust. 1 lit. b i c RODO).
        </li>
      </ul>

      <h2>4. Komu przekazujemy dane</h2>
      <p>Tylko dostawcom, bez których aplikacja nie działa:</p>
      <ul>
        <li>Supabase – baza danych, logowanie i serwery aplikacji,</li>
        <li>RevenueCat – obsługa subskrypcji,</li>
        <li>Apple i Google – logowanie, płatności, rozpoznawanie mowy,</li>
        <li>kie.ai i Anthropic – analiza tekstu notatek głosowych.</li>
      </ul>
      <p>
        Część tych dostawców może przetwarzać dane poza Europejskim Obszarem
        Gospodarczym. Odbywa się to na podstawie standardowych klauzul
        umownych Komisji Europejskiej lub innych zabezpieczeń wymaganych przez
        RODO.
      </p>

      <h2>5. Jak długo przechowujemy dane</h2>
      <p>
        Dopóki masz konto. Po usunięciu konta (Więcej → Twój profil → Usuń konto)
        dane dziennika i konta są trwale usuwane. Dane rozliczeniowe możemy
        przechowywać dłużej, jeśli wymaga tego prawo.
      </p>

      <h2>6. Twoje prawa</h2>
      <p>
        Masz prawo do dostępu do danych, ich sprostowania, usunięcia,
        ograniczenia przetwarzania, przeniesienia oraz wycofania zgody. Napisz
        na <a href={`mailto:${MAIL}`}>{MAIL}</a>. Możesz też złożyć skargę do
        Prezesa Urzędu Ochrony Danych Osobowych (uodo.gov.pl).
      </p>

      <h2>7. Dzieci</h2>
      <p>Aplikacja nie jest przeznaczona dla osób poniżej 16 lat.</p>

      <h2>8. Zmiany</h2>
      <p>
        O istotnych zmianach tej polityki poinformujemy w aplikacji. Data
        ostatniej zmiany jest podana na górze strony.
      </p>
    </LegalPage>
  );
}
