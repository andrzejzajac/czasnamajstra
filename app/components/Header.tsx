import Logo from "./Logo";

// Шапка: зліва лого (веде на початок головної), справа червона кнопка «Kontakt» (до футера).
export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <a href="/" className="header-home" aria-label="Czas na Majstra — strona główna">
          <Logo />
        </a>
        <a href="#kontakt" className="header-button">
          <span>Kontakt</span>
        </a>
      </div>
    </header>
  );
}
