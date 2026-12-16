import CertifiedItem from "../components/CertifiedItem";
import Reveal from "../components/Reveal";

const Certificates = () => {
  return (
    <section id="certificates" className="certificates section container">
      <Reveal as="h2" id="certificates-title" className="section_title">
        Meus <span>Certificados</span>
      </Reveal>

      <CertifiedItem />
    </section>
  );
};

export default Certificates;
