/* eslint-disable react/prop-types */
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const ProjectCard = ({
  title,
  description,
  techs = [],
  site,
  siteLabel,
  github,
  img,
  logo,
  icon,
  coverLabel,
  badge,
}) => {
  return (
    <article className="project_card">
      <div className="project_cover">
        {img ? (
          <img
            src={img}
            alt={`Prévia do projeto ${title}`}
            loading="lazy"
            draggable={false}
          />
        ) : (
          <div
            className={`project_cover-art${
              logo ? " project_cover-art--logo" : ""
            }`}
          >
            {logo ? (
              <img
                src={logo}
                alt={`Logo do projeto ${title}`}
                className="project_cover-logo"
                loading="lazy"
                draggable={false}
              />
            ) : (
              <>
                <span className="project_cover-icon" aria-hidden="true">
                  {icon}
                </span>
                {coverLabel && (
                  <span className="project_cover-label">{coverLabel}</span>
                )}
              </>
            )}
          </div>
        )}

        {badge && <span className="project_badge">{badge}</span>}
      </div>

      <div className="project_body">
        <h4 className="project_title">{title}</h4>
        <p className="project_desc">{description}</p>

        {techs.length > 0 && (
          <ul className="project_techs" aria-label={`Tecnologias do projeto ${title}`}>
            {techs.map((tech) => (
              <li className="project_tech" key={tech}>
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="project_actions">
          {site && (
            <a
              className="project_link project_link--site"
              href={site}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Acessar o site do projeto ${title} (abre em nova aba)`}
            >
              <span className="project_link-label">
                {siteLabel || "Ver site"}
              </span>
              <FiExternalLink aria-hidden="true" />
            </a>
          )}

          {github && (
            <a
              className="project_link project_link--github"
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver o código do projeto ${title} no GitHub (abre em nova aba)`}
            >
              <FaGithub aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
