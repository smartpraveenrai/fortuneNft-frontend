import SpinnerLoader from "../../Spinner";

const Button = ({
  text,
  type = "button",
  className,
  children,
  outline,
  btnStyle,
  disabled,
  onClick,
  isLoading,
  active,
  disableStyle,
}) => {
  const defaultBg = "#8358FF";
  const bgColr = active ? defaultBg : active !== undefined ? "" : defaultBg;
  const customStyle = disableStyle
    ? undefined
    : {
        background: bgColr,
        cursor: disabled || isLoading ? "not-allowed" : "pointer",
      };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isLoading || disabled} // :point_left: FIXED
      className={`min-h-min rounded-[8px] justify-center text-white ${active ? "text-white" : ""} font-medium sm:px-6 px-4
        sm:py-3 py-2.5 text-center ${className} normal-case ${
        outline ? "btn-outline" : ""
      } ${btnStyle ? btnStyle : ""} ${
        disabled || isLoading ? "opacity-50 cursor-not-allowed" : ""
      }`}
      style={customStyle}
    >
      {children}
      {isLoading ? <SpinnerLoader /> : text}
    </button>
  );
};
export default Button;