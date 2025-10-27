import React from "react";
import { Input } from "../ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group";

const InputStyleField = ({ label, value, onHandleChange }) => {
  const formattedValue = (val) => {
    if (!val) return "";
    return val.toString().replace("px", "").replace("%", "");
  };

  const handleChange = (e) => {
    const newValue = e.target.value;
    // If user clears the input, set it to empty string
    if (newValue === "") {
      onHandleChange("");
    } else {
      // Always append px so it’s a valid CSS value
      onHandleChange(`${newValue}px`);
    }
  };

  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium">{label}</label>
      <InputGroup>
        <InputGroupInput
          type="number"
          value={formattedValue(value)}
          onChange={handleChange}
        />
        <InputGroupAddon align="inline-end">px</InputGroupAddon>
      </InputGroup>
    </div>
  );
};

export default InputStyleField;
