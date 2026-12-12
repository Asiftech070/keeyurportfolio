
import Navbar from "../components/layout/Navbar";
import HeroSection from "../components/sections/HeroSection";
import InfiniteMarquee from "../components/effects/InfiniteMarquee";
import AnimatedCounter from "../components/effects/AnimatedCounter";
import { portfolio } from "../data/portfolio";
import About from "../components/sections/About";
import Path from "../components/sections/path";
import Academy from "../components/sections/Academy";
import Teaching from "../components/sections/Teaching";
import Lessons from "../components/sections/Lessons";
import StudentNotes from "../components/sections/StudentNotes";
import GivingBack from "../components/sections/GivingBack";
import Footer from "../components/layout/Footer";
import Contact from "../components/sections/Contact";

const sections = [
  { id: "about", name: "About", number: "01" },
  { id: "journey", name: "Journey", number: "02" },
  { id: "academy", name: "Shakti Academy", number: "03" },
  { id: "teaching", name: "What I teach", number: "04" },
  { id: "lessons", name: "Free lessons", number: "05" },
  { id: "testimonials", name: "Students say", number: "06" },
  { id: "giving-back", name: "Giving back", number: "07" },
  { id: "contact", name: "Let's talk", number: "08" },
];

export default function Home() {
  return (
    <>
      {/* <Navbar /> */}
      <HeroSection />
      <StudentNotes/>
      <About/>
      <Path/>
      <Academy/>
      <Teaching/>
      <Lessons/>
      <GivingBack/>
      <Contact/>
      {/* <Footer/> */}
    </>
  );
}
