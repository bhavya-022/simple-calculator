import React from "react";

const InputField = ({ placeholder, value, onChange }) => {
  return (
    <input
      type="number"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="input"
    />
  );
};

export default InputField;