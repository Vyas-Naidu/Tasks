function PaymentInfo({
  formData,
  handleChange,
  nextStep,
  prevStep
}) {

  return (
    <div className="form-step">

      <h2>Payment Information</h2>

      <div className="form-group">
        <label>Card Holder</label>

        <input
          type="text"
          name="cardHolder"
          placeholder="Enter card holder name"
          value={formData.cardHolder}
          onChange={handleChange}
        />
      </div>

      <div className="button-group">

        <button onClick={prevStep}>
          Previous
        </button>

        <button onClick={nextStep}>
          Review
        </button>

      </div>

    </div>
  );
}

export default PaymentInfo;