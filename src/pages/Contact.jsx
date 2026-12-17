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

const fieldIds = {
  name: "contact-name",
  email: "contact-email",
  subject: "contact-subject",
  message: "contact-message",
};

const Contact = () => {
  const [isDisabled, setIsDisabled] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const [typeMessage, setTypeMessage] = useState("");
  const [invalidFields, setInvalidFields] = useState([]);
  const feedbackTimer = useRef(null);

  const clearFeedbackTimer = () => {
    if (feedbackTimer.current) {
      clearTimeout(feedbackTimer.current);
      feedbackTimer.current = null;
    }
  };

  const showFeedback = (type, duration = null) => {
    clearFeedbackTimer();
    setTypeMessage(type);
    setShowMessage(true);
    if (duration) {
      feedbackTimer.current = setTimeout(() => {
        setShowMessage(false);
      }, duration);
    }
  };

  const clearInvalidField = (field) => {
    setInvalidFields((prev) =>
      prev.includes(field) ? prev.filter((item) => item !== field) : prev
    );
  };

  useEffect(() => {
    return () => clearFeedbackTimer();
  }, []);

  const sendEmail = async (event) => {
    event.preventDefault();

    if (isDisabled) return;

    const values = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    };

    const emptyFields = Object.entries(values)
      .filter(([, value]) => !value)
      .map(([field]) => field);

    if (emptyFields.length > 0) {
      setInvalidFields(emptyFields);
      showFeedback("error-empty");
      document.getElementById(fieldIds[emptyFields[0]])?.focus();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      setInvalidFields(["email"]);
      showFeedback("error-email");
      document.getElementById(fieldIds.email)?.focus();
      return;
    }

    setInvalidFields([]);
    setIsDisabled(true);
    clearFeedbackTimer();
    setShowMessage(false);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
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
      showFeedback("error");
    } finally {
      setIsDisabled(false);
    }
  };

  const feedbackClass =
    typeMessage === "success" ? "success" : typeMessage ? "error" : "";

  const invalidProps = (field) => ({
    "aria-invalid": invalidFields.includes(field) || undefined,
    "aria-describedby": invalidFields.includes(field)
      ? "contact-feedback"
      : undefined,
  });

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
              <span className="info_icon" aria-hidden="true">
                <FaWhatsapp />
              </span>
              <div>
                <span className="info_title">WhatsApp</span>
                <p className="info_desc">
                  <a
                    href="https://api.whatsapp.com/send/?phone=5583988729338&text&type=phone_number&app_absent=0"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    (83) 98872-9338
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </p>
              </div>
            </div>

            <div className="info_item">
              <span className="info_icon" aria-hidden="true">
                <FaEnvelope />
              </span>
              <div>
                <span className="info_title">E-mail</span>
                <p className="info_desc">
                  <a href="mailto:filipe.miranda.dev@gmail.com">
                    filipe.miranda.dev@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="contact_socials">
            <a
              href="https://www.linkedin.com/in/filipemiranda22/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact_social-link"
              aria-label="LinkedIn (abre em nova aba)"
            >
              <FaLinkedinIn aria-hidden="true" />
            </a>
            <a
              href="https://github.com/FilipeMiranda22"
              target="_blank"
              rel="noopener noreferrer"
              className="contact_social-link"
              aria-label="GitHub (abre em nova aba)"
            >
              <FaGithub aria-hidden="true" />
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
              <label className="form_label" htmlFor="contact-name">
                Nome
              </label>
              <input
                id="contact-name"
                type="text"
                className="form_control"
                name="from_name"
                autoComplete="name"
                placeholder="Seu nome"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  clearInvalidField("name");
                }}
                {...invalidProps("name")}
              />
            </div>
            <div className="form_input-div">
              <label className="form_label" htmlFor="contact-email">
                E-mail
              </label>
              <input
                id="contact-email"
                type="email"
                className="form_control"
                name="email"
                autoComplete="email"
                placeholder="seuemail@email.com"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearInvalidField("email");
                }}
                {...invalidProps("email")}
              />
            </div>
            <div className="form_input-div">
              <label className="form_label" htmlFor="contact-subject">
                Assunto
              </label>
              <input
                id="contact-subject"
                type="text"
                className="form_control"
                name="subject"
                placeholder="Sobre o que deseja falar?"
                required
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  clearInvalidField("subject");
                }}
                {...invalidProps("subject")}
              />
            </div>
          </div>

          <div className="form_input-div">
            <label className="form_label" htmlFor="contact-message">
              Mensagem
            </label>
            <textarea
              id="contact-message"
              className="form_control textarea"
              name="message"
              placeholder="Escreva sua mensagem..."
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                clearInvalidField("message");
              }}
              {...invalidProps("message")}
            ></textarea>

            <div className="button-group">
              <button
                type="submit"
                className={`button ${isDisabled ? "disabled" : ""}`}
                disabled={isDisabled}
                aria-busy={isDisabled}
              >
                {isDisabled ? "Enviando..." : "Enviar"}
                <span className="button_icon contact_button-icon" aria-hidden="true">
                  <FiSend />
                </span>
              </button>

              {showMessage && typeMessage && (
                <div
                  aria-hidden="true"
                  className={`email_message ${feedbackClass} show`}
                >
                  {feedbackMessages[typeMessage]}
                </div>
              )}
            </div>

            <p
              id="contact-feedback"
              className="sr-only"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              {showMessage ? feedbackMessages[typeMessage] : ""}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
