import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaWhatsapp, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import Reveal from "../components/Reveal";
import "./Contact.css";

const serviceId = import.meta.env.VITE_SERVICE_ID_EMAIL || "contactGmail";
const templateId = import.meta.env.VITE_TEMPLATE_ID_EMAIL || "template_aa55hye";
const publicKey = import.meta.env.VITE_API_KEY || "mLIGOG_HCtXuYMcRa";

const feedbackMessages = {
  "error-empty": "Preencha todos os campos, por favor!",
  "error-email": "Informe um e-mail válido.",
  success: "E-mail enviado com sucesso!",
  error:
    "Não foi possível enviar o e-mail agora. Tente novamente ou fale pelo WhatsApp.",
};

const Contact = () => {
  const [isDisabled, setIsDisabled] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const [typeMessage, setTypeMessage] = useState("");
  const feedbackTimer = useRef(null);

  const clearFeedbackTimer = () => {
    if (feedbackTimer.current) {
      clearTimeout(feedbackTimer.current);
      feedbackTimer.current = null;
    }
  };

  const showFeedback = (type, duration) => {
    clearFeedbackTimer();
    setTypeMessage(type);
    setShowMessage(true);
    feedbackTimer.current = setTimeout(() => {
      setShowMessage(false);
    }, duration);
  };

  useEffect(() => {
    return () => clearFeedbackTimer();
  }, []);

  const sendEmail = async (event) => {
    event.preventDefault();

    if (isDisabled) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      showFeedback("error-empty", 4000);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      showFeedback("error-email", 4000);
      return;
    }

    setIsDisabled(true);
    clearFeedbackTimer();
    setShowMessage(false);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
        },
        { publicKey }
      );

      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      showFeedback("success", 5000);
    } catch (error) {
      console.error("Erro ao enviar o email:", error);
      showFeedback("error", 7000);
    } finally {
      setIsDisabled(false);
    }
  };

  const feedbackClass =
    typeMessage === "success" ? "success" : typeMessage ? "error" : "";

  return (
    <section id="contact" className="contact section">
      <Reveal as="h2" className="section_title">
        Fale <span>Comigo!</span>
      </Reveal>

      <div className="contact_container container grid">
        <Reveal className="contact_data">
          <h3 className="contact_title">Não seja Tímido</h3>
          <p className="contact_description">
            Caso tenha gostado do meu trabalho, preencha o formulário ao lado e
            envie um e-mail para mim. Se preferir, também pode entrar em contato
            através do WhatsApp logo abaixo:
          </p>
          <div className="contact_info">
            <div className="info_item">
              <a
                href="https://api.whatsapp.com/send/?phone=5583988729338&text&type=phone_number&app_absent=0"
                target="_blank"
                rel="noreferrer"
                aria-label="Falar pelo WhatsApp"
              >
                <FaWhatsapp className="info_icon" />
              </a>
              <div>
                <span className="info_title">WhatsApp</span>
                <h4 className="info_desc">
                  <a
                    href="https://api.whatsapp.com/send/?phone=5583988729338&text&type=phone_number&app_absent=0"
                    target="_blank"
                    rel="noreferrer"
                  >
                    (83) 98872-9338
                  </a>
                </h4>
              </div>
            </div>

            <div className="info_item">
              <a
                href="mailto:filipe.miranda.dev@gmail.com"
                aria-label="Enviar e-mail para Filipe"
              >
                <FaEnvelope className="info_icon" />
              </a>
              <div>
                <span className="info_title">E-mail</span>
                <h4 className="info_desc">
                  <a href="mailto:filipe.miranda.dev@gmail.com">
                    filipe.miranda.dev@gmail.com
                  </a>
                </h4>
              </div>
            </div>
          </div>

          <div className="contact_socials">
            <a
              href="https://www.linkedin.com/in/filipemiranda22/"
              target="_blank"
              rel="noreferrer"
              className="contact_social-link"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://github.com/FilipeMiranda22"
              target="_blank"
              rel="noreferrer"
              className="contact_social-link"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
          </div>
        </Reveal>

        <Reveal
          as="form"
          onSubmit={sendEmail}
          className="contact_form"
          delay={0.1}
          noValidate
        >
          <div className="form_input-group">
            <div className="form_input-div">
              <input
                type="text"
                placeholder="Seu Nome"
                className="form_control"
                name="from_name"
                autoComplete="name"
                aria-label="Seu nome"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="form_input-div">
              <input
                type="email"
                placeholder="Seu E-mail"
                className="form_control"
                name="email"
                autoComplete="email"
                aria-label="Seu e-mail"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="form_input-div">
              <input
                type="text"
                placeholder="Seu Assunto"
                className="form_control"
                name="subject"
                aria-label="Assunto"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>
          </div>

          <div className="form_input-div">
            <textarea
              className="form_control textarea"
              placeholder="Sua Mensagem"
              name="message"
              aria-label="Mensagem"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>

            <div className="button-group">
              <button
                type="submit"
                className={`button ${isDisabled ? "disabled" : ""}`}
                disabled={isDisabled}
              >
                {isDisabled ? "Enviando..." : "Enviar"}
                <span className="button_icon contact_button-icon">
                  <FiSend />
                </span>
              </button>

              {showMessage && typeMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`email_message ${feedbackClass} show`}
                >
                  {feedbackMessages[typeMessage]}
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
