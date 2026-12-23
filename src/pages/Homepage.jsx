import Loader from "../components/Loader";
import heroimg from "../assets/motion/heroimg.png";
import motionDesktop from "../assets/motion/motionDesktop.webm";

function Homepage() {
  return (
    <section className="hero_container">
      {/* <Loader /> */}
      <div>
        <img src={heroimg} alt="hero" />
      </div>
      <video src={motionDesktop} autoPlay muted loop playsInline />
    </section>
  );
}

export default Homepage;
