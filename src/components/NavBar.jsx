import logoNav from "../assets/assets-nav/logoNav.png";
import NavFootLinks from "./NavFootLinks";

function NavBar() {
  return (
    <nav className="nav_container">
      <img width={100} src={logoNav} alt="logotipo" />
      <NavFootLinks className="nav_menu" showArrow />
    </nav>
  );
}

export default NavBar;
