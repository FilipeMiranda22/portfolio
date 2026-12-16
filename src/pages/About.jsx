import { FaDownload } from "react-icons/fa";
import Info from "../components/Info";
import Stats from "../components/Stats";
import Skills from "../components/Skills";
import Reveal from "../components/Reveal";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="section container">
      <div className="about">
        <Reveal as="h2" className="section_title">
          Sobre <span>Mim</span>
        </Reveal>

        <div className="about_container grid">
          <Reveal className="about_info" amount={0.15}>
            <h3 className="section_subtitle">Informações Pessoais</h3>

            <ul className="info_list grid">
              <Info />
            </ul>

            <p className="about_bio">
              Desenvolvedor Full-Stack focado em aplicações web e mobile, do
              back-end à interface.
            </p>

            <div className="about_tags">
              <span>Front-end</span>
              <span>Mobile</span>
              <span>Back-end</span>
              <span>APIs & Integrações</span>
              <span>Infra & Deploy</span>
            </div>

            <a
              href="https://drive.google.com/file/d/1i_0iIIsIDuhDZH5vPQybBLF4uN0SQ8Ix/view?usp=sharing"
              className="button"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visualizar Cv
              <span className="sr-only"> (abre em nova aba)</span>
              <span className="button_icon" aria-hidden="true">
                <FaDownload />
              </span>
            </a>
          </Reveal>

          <div className="stats grid">
            <Stats />
          </div>
        </div>
      </div>

      <div className="separator"></div>

      <section className="skills">
        <Reveal as="h3" className="section_subtitle subtitle_center">
          Habilidades e Tecnologias
        </Reveal>
        <Skills />
      </section>
    </section>
  );
};

export default About;
