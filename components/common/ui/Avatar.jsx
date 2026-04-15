import React from "react";

const Avatar = ({
  image,
  alt = "User Avatar",
  size = 40,
  className = "",
}) => {
  const defaultImage = "/images/user_placeholdeer.png";

  return (
    <img
      src={image || defaultImage}
      alt={alt || "avatar"}
      className={`rounded-full object-cover ${className}`}
      style={{ width: size, height: size }}
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = defaultImage;
      }}
    />
  );
};

export default Avatar;
