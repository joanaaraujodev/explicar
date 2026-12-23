import NavFootLinks from "./NavFootLinks";
import buttontop from "../assets/assets-footer/buttontop.png";
import explicarBig from "../assets/assets-footer/explicarBig.png";
import facebook from "../assets/social-icons/facebook.png";
import whatsapp from "../assets/social-icons/whatsapp.png";

function Footer() {
  const backToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const yearCopyright = () => {
    const date = new Date();
    const year = date.getFullYear();
    return year;
  };
  return (
    <footer id="contactos" className="footer_container">
      <section className="footer_row1">
        <div className="footer_column1">
          <strong className="footer_title">Menu</strong>

          <NavFootLinks className="footer_menu" />
        </div>
        <div className="footer_info">
          <strong className="footer_title">Fale Connosco</strong>
          <div className="footer_info_detail">
            <a
              className="footer_container_adress"
              href="https://www.google.com/maps?sca_esv=f6888a27e4d63945&hl=pt-PT&sxsrf=AKL5yDjYQodepzcz4lg4IMM5YA12VtC-iQ:1794330411091&uds=AE2AFgbf06ZzDvczg9XBG5Z3qflXvjitkaQSyip5iRtV2S5OJ7qYyMHQXR7gpHZ3UIPKp2lKvq1cqJDwr9PV7Xv9aVTgjIeWkgrHuutnPe5eTumjOPUUwLjwuSAVsKxjD9-3DIJ_RkMXwgTKOZTOWThr4H1HfH29tawfd_lZV-WrYURjfqxKBqbBQyP-ILWxPpOBAuTbXbet&si=AE1YtOqiKPb2pdLXAi8quZ9vbH4aVq_aX8-3H9iFBLpRNK95c7VQGcBQGNBURX8UObjrZNF7FPd9Bm_Izoe4MWyYc0NAUHDuZ21gfeA5jf5CNUbSCzcI4lDalh5SWlDmIhDckpkBDHBgKOq3Onx5RZEOp5HW_INEPS5JoJGAiGtrFMV_dUdkopA%3D&biw=2560&bih=1352&dpr=2&um=1&ie=UTF-8&fb=1&gl=pt&sa=X&geocode=KTf47yB9byQNMQgNJssao9ol&daddr=Av.+do+Dr.+Antunes+Guimar%C3%A3es+63+3%C2%B0+Andar,+4100-079+Porto"
              target="_blank"
            >
              Av. do Dr. Antunes
              <br />
              Guimarães 63,
              <br />
              3º andar 4100-079 Porto
            </a>

            <div className="footer_shedule">
              <span className="footer_shedule_line">
                <strong>seg-sex</strong>8h30-19h
              </span>
              <span className="footer_shedule_line">
                <strong>sab</strong>9h-13h
              </span>
              <span className="footer_shedule_line">
                <strong>dom</strong>15h-19h
              </span>
            </div>
          </div>
        </div>
        {/* <a
            href="https://www.academia-hc.online/login?next=%2Fadmin"
            target="_blank"
          >
            academia-hc.online
          </a> */}
        {/* <div className="footer_otherlinks"> */}

        <div className="footer_otherlinks">
          <div className="footer_otherlinks-1">
            <a
              target="_blank"
              href="https://www.facebook.com/HenriqueTrigueirosCunha/"
            >
              <img src={facebook} alt="facebook icon" />
            </a>
            <a target="_blank" href="https://wa.me/351912447177">
              <img src={whatsapp} alt="whatsapp icon" />
            </a>
          </div>

          <a
            target="_blank"
            href="https://www.google.com/maps?sca_esv=f6888a27e4d63945&hl=pt-PT&sxsrf=AKL5yDjYQodepzcz4lg4IMM5YA12VtC-iQ:1794330411091&uds=AE2AFgbf06ZzDvczg9XBG5Z3qflXvjitkaQSyip5iRtV2S5OJ7qYyMHQXR7gpHZ3UIPKp2lKvq1cqJDwr9PV7Xv9aVTgjIeWkgrHuutnPe5eTumjOPUUwLjwuSAVsKxjD9-3DIJ_RkMXwgTKOZTOWThr4H1HfH29tawfd_lZV-WrYURjfqxKBqbBQyP-ILWxPpOBAuTbXbet&si=AE1YtOqiKPb2pdLXAi8quZ9vbH4aVq_aX8-3H9iFBLpRNK95c7VQGcBQGNBURX8UObjrZNF7FPd9Bm_Izoe4MWyYc0NAUHDuZ21gfeA5jf5CNUbSCzcI4lDalh5SWlDmIhDckpkBDHBgKOq3Onx5RZEOp5HW_INEPS5JoJGAiGtrFMV_dUdkopA%3D&biw=2560&bih=1352&dpr=2&um=1&ie=UTF-8&fb=1&gl=pt&sa=X&geocode=KTf47yB9byQNMQgNJssao9ol&daddr=Av.+do+Dr.+Antunes+Guimar%C3%A3es+63+3%C2%B0+Andar,+4100-079+Porto"
          >
            Obter direções
          </a>
          {/* </div> */}
        </div>
        <button onClick={backToTop} className="footer_section3_backtotop">
          <img src={buttontop} alt="back to top" />
        </button>
      </section>
      <section className="footer_row2">
        <span>Henrique Trigueiros Cunha, Explicadores Associados</span>
        <img src={explicarBig} alt="explicar.pt" />
      </section>
      <section className="footer_row3">
        <span>Copyright © {yearCopyright()} HC</span>
        <span>Design por Estúdio Ricardo Daniel</span>
        <span>Política de Privacidade</span>
      </section>
    </footer>
  );
}

export default Footer;
