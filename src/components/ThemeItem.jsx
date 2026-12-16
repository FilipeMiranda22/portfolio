/* eslint-disable react/prop-types */

const ThemeItem = ({ name, color, darkColor, img, changeColor, selected }) => {
  return (
    <button
      type="button"
      className="theme_btn"
      onClick={() => changeColor(color, darkColor)}
      aria-label={`Selecionar tema ${name}`}
      aria-pressed={selected}
      title={name}
    >
      <img src={img} alt="" className="theme_img" />
    </button>
  );
};

export default ThemeItem;
