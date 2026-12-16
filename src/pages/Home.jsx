import Profile from "../assets/my_photo.webp";
import { motion } from "motion/react";
import { FaArrowRight } from "react-icons/fa";
import "./Home.css";

const Home = () => {
  return (
    <section id="home" className="home section">
      <motion.div
        className="color_block"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      <div className="home_container container grid">
        <motion.img
          src={Profile}
          alt="Foto de Filipe Miranda"
          className="home_img"
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.02 }}
        />

        <div className="home_content">
          <motion.div
            className="home_data"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.65,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <h1 className="home_title">
              <span className="home_title-name">Eu sou Filipe</span>{" "}
              <span className="home_title-role">Full-Stack Dev</span>
            </h1>

            <p className="home_description">
              Sou formado em Engenharia da Computação pelo IFPB e tenho quase 3
              anos de experiência como desenvolvedor Full-Stack. Minha
              especialidade é o
              desenvolvimento front-end e mobile, mas também tenho experiência no
              back-end, o que me permite construir aplicações completas, do banco
              à interface. Trabalho com diferentes tecnologias e busco sempre
              entregar soluções funcionais, bem estruturadas e com boa
              experiência para o usuário.
            </p>

            <a href="#about" className="button">
              Mais sobre mim{" "}
              <span className="button_icon" aria-hidden="true">
                <FaArrowRight />
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Home;
