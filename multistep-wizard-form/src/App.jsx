import { useState } from "react";

import Stepper from "./components/Stepper";
import PersonalInfo from "./components/PersonalInfo";
import AddressInfo from "./components/AddressInfo";
import PaymentInfo from "./components/PaymentInfo";
import Review from "./components/Review";

import "./styles/app.css";
import "./styles/stepper.css";
import "./styles/form.css";
import "./styles/button.css";
import "./styles/review.css";
import "./styles/responsive.css";

function App() {

  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    city: "",
    zip: "",
    cardHolder: ""
  });

  const nextStep = () => {
    setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  return (
    <div className="app">

      <div className="form-container">

        <Stepper currentStep={step} />

        {step === 1 && (
          <PersonalInfo
            formData={formData}
            handleChange={handleChange}
            nextStep={nextStep}
          />
        )}

        {step === 2 && (
          <AddressInfo
            formData={formData}
            handleChange={handleChange}
            nextStep={nextStep}
            prevStep={prevStep}
          />
        )}

        {step === 3 && (
          <PaymentInfo
            formData={formData}
            handleChange={handleChange}
            nextStep={nextStep}
            prevStep={prevStep}
          />
        )}

        {step === 4 && (
          <Review
            formData={formData}
            prevStep={prevStep}
          />
        )}

      </div>

    </div>
  );
}

export default App;