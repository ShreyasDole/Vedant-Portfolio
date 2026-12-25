import { Loader } from "../components/Motion.jsx";
import { Hero, Intro, Work, Services, Process, About, Resume, Faq, Cta } from "../components/Sections.jsx";

export default function Home() {
  return (
    <>
      <Loader />
      <Hero />
      <Intro />
      <Work />
      <Services />
      <Process />
      <About />
      <Resume />
      <Faq />
      <Cta />
    </>
  );
}
