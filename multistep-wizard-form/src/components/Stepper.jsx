function Stepper({ currentStep }) {

  const steps = [1, 2, 3, 4];

  return (
    <div className="stepper">

      {steps.map((step) => (

        <div
          key={step}
          className={
            currentStep === step
              ? "step active"
              : currentStep > step
              ? "step completed"
              : "step"
          }
        >
          {step}
        </div>

      ))}

    </div>
  );
}

export default Stepper;