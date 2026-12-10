import { PHONE } from "../lib/seo";

const PHONE_HREF = `tel:${PHONE.replace(/\s/g, "")}`;

// Лише на телефоні: панель внизу екрана завжди під рукою — подзвонити або перейти до форми.
export default function MobileBar() {
  return (
    <div className="mbar">
      <a href={PHONE_HREF} className="mbar-call">
        <span>Zadzwoń</span>
      </a>
      <a href="#zamow" className="mbar-order">
        <span>Zamów majstra</span>
      </a>
    </div>
  );
}
