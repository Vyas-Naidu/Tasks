import { useState } from "react";
import ValidationChecklist from "./ValidationChecklist";
import "../styles/PasswordValidator.css";
import { validatePassword } from "../utils/passwordValidation";

function PasswordValidator() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isTouched, setIsTouched] = useState(false);
  const validation = validatePassword(password);

  function handleChange(event) {
  setPassword(event.target.value);

  if (!isTouched) {
    setIsTouched(true);
  }
}

  function toggleVisibility() {
    setShowPassword((prev) => !prev);
  }

  return (
    <div className="validator-container">
      <h1>Password Validator</h1>

      <div className="input-group">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter password"
          value={password}
          onChange={handleChange}
        />

        <button onClick={toggleVisibility}>
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>

      <ValidationChecklist
            validation={validation}
            isTouched={isTouched}
      />
    </div>
  );
}

export default PasswordValidator;