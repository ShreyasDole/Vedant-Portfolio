import { Loader } from "../components/Motion.jsx";
import { Hero, Intro, Work, Strengths, About, Resume, Faq, Cta } from "../components/Sections.jsx";

export default function Home() {
  return (
    <>
      <Loader />
      <Hero />
      <Intro />
      <Work />
      <Strengths />
      <About />
      <Resume />
      <Faq />
      <Cta />
    </>
  );
}
