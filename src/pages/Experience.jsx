import { FaBriefcase, FaGraduationCap } from "react-icons/fa";
import ResumeItem from "../components/ResumeItem";
import Reveal from "../components/Reveal";
import { resume } from "../data";
import "./Experience.css";

const Experience = () => {
  return (
    <section id="experience" className="experience section container">
      <Reveal as="h2" className="section_title">
        Experiência e <span>Formação</span>
      </Reveal>

      <div className="resume_container grid">
        <div className="resume_data">
          <Reveal as="h3" className="resume_heading">
            <FaBriefcase aria-hidden="true" />
            Experiência Profissional
          </Reveal>
          {resume.map((val, index) => {
            if (val.category === "experience") {
              return <ResumeItem key={val.id} {...val} delay={index * 0.06} />;
            }
          })}
        </div>

        <div className="resume_data">
          <Reveal as="h3" className="resume_heading" delay={0.08}>
            <FaGraduationCap aria-hidden="true" />
            Formação Acadêmica
          </Reveal>
          {resume.map((val, index) => {
            if (val.category === "education") {
              return <ResumeItem key={val.id} {...val} delay={index * 0.06} />;
            }
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
