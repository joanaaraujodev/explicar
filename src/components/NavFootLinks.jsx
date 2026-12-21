import arrow from "../assets/assets-nav/arrow.svg";

function NavFootLinks({ showArrow = false }) {
  return (
    <nav className="nav_container">
      <a href="#henrique">
        {showArrow && <img src={arrow} alt="arrow" />}
        Henrique
      </a>
      <a href="#associados">
        {showArrow && <img src={arrow} alt="arrow" />}
        Associados
      </a>
      <a href="#avaliações">Avaliações </a>
      <a href="#faqs">
        {showArrow && <img src={arrow} alt="arrow" />}
        FAQS
      </a>
      <a href="#contactos">
        {showArrow && <img src={arrow} alt="arrow" />}
        Contactos
      </a>
    </nav>
  );
}

export default NavFootLinks;
