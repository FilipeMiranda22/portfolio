import { personalInfo } from '../data'

const Info = () => {
  return (
    <>
      {personalInfo.map(({ title, description, link }, index ) => { 
        return (
          <li className="info_item" key={index}>
            <span className="info_title">{title}</span>
            <span className="info_description">
              {link ? (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="info_link"
                >
                  {description}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              ) : (
                description
              )}
            </span>
          </li>
        );
      })}
    </>
  )
}

export default Info