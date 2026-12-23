import Arrow from "../components/Arrow";

function NavFootLinks({ className, showArrow = false }) {
  return (
    <nav className={className}>
      <a className="nav_link" href="#henrique">
        {showArrow && (
          <>
            <Arrow />
            <strong>01</strong>
          </>
        )}
        HENRIQUE
      </a>
      <a className="nav_link" href="#associados">
        {showArrow && (
          <>
            <Arrow />
            <strong>02</strong>
          </>
        )}
        ASSOCIADOS
      </a>
      <a className="nav_link" href="#avaliações">
        {showArrow && (
          <>
            <Arrow />
            <strong>03</strong>
          </>
        )}
        AVALIAÇÕES
      </a>
      <a className="nav_link" href="#faqs">
        {showArrow && (
          <>
            <Arrow />
            <strong>04</strong>
          </>
        )}
        FAQS
      </a>
      <a className="nav_link" href="#contactos">
        {showArrow && (
          <>
            <Arrow />
            <strong>04</strong>
          </>
        )}
        CONTACTOS
      </a>
    </nav>
  );
}

export default NavFootLinks;
