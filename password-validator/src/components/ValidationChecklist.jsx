import "../styles/ValidationChecklist.css";

function ValidationChecklist({ validation, isTouched }) {
  if (!isTouched) {
    return null;
  }

  return (
    <div className="checklist">
      <p className={validation.minLength ? "valid" : "invalid"}>
        {validation.minLength ? "✔" : "✖"} Minimum 8 characters
      </p>

      <p className={validation.hasUppercase ? "valid" : "invalid"}>
        {validation.hasUppercase ? "✔" : "✖"} At least 1 uppercase letter
      </p>

      <p className={validation.hasNumber ? "valid" : "invalid"}>
        {validation.hasNumber ? "✔" : "✖"} At least 1 number
      </p>

      <p className={validation.hasSpecialChar ? "valid" : "invalid"}>
        {validation.hasSpecialChar ? "✔" : "✖"} At least 1 special character
      </p>
    </div>
  );
}

export default ValidationChecklist;