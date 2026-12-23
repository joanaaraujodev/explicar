import Loader from "../components/Loader";
import heroimg from "../assets/motion/heroimg.png";
import motionDesktop from "../assets/motion/motionDesktop.webm";

function Homepage() {
  return (
    <section className="hero_container">
      <div className="hero_info">
        <a
          target="_blank"
          href="https://www.google.com/maps?sca_esv=f6888a27e4d63945&hl=pt-PT&sxsrf=AKL5yDjYQodepzcz4lg4IMM5YA12VtC-iQ:1794330411091&uds=AE2AFgbf06ZzDvczg9XBG5Z3qflXvjitkaQSyip5iRtV2S5OJ7qYyMHQXR7gpHZ3UIPKp2lKvq1cqJDwr9PV7Xv9aVTgjIeWkgrHuutnPe5eTumjOPUUwLjwuSAVsKxjD9-3DIJ_RkMXwgTKOZTOWThr4H1HfH29tawfd_lZV-WrYURjfqxKBqbBQyP-ILWxPpOBAuTbXbet&si=AE1YtOqiKPb2pdLXAi8quZ9vbH4aVq_aX8-3H9iFBLpRNK95c7VQGcBQGNBURX8UObjrZNF7FPd9Bm_Izoe4MWyYc0NAUHDuZ21gfeA5jf5CNUbSCzcI4lDalh5SWlDmIhDckpkBDHBgKOq3Onx5RZEOp5HW_INEPS5JoJGAiGtrFMV_dUdkopA%3D&biw=2560&bih=1352&dpr=2&um=1&ie=UTF-8&fb=1&gl=pt&sa=X&geocode=KTf47yB9byQNMQgNJssao9ol&daddr=Av.+do+Dr.+Antunes+Guimar%C3%A3es+63+3%C2%B0+Andar,+4100-079+Porto"
        >
          Porto | Fonte da Moura
        </a>
        <h1>EXPLICAÇÕES</h1>
      </div>
      <div className="hero_video">
        <video src={motionDesktop} autoPlay muted loop playsInline />
      </div>

      <div className="hero_1990">
        <span>desde</span>
        <strong>1990</strong>
      </div>
    </section>
  );
}

export default Homepage;
