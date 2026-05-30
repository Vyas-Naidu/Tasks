function AddressInfo({
  formData,
  handleChange,
  nextStep,
  prevStep
}) {

  return (
    <div className="form-step">

      <h2>Address Information</h2>

      <div className="form-group">
        <label>Country</label>

        <input
          type="text"
          name="country"
          placeholder="Enter country"
          value={formData.country}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>City</label>

        <input
          type="text"
          name="city"
          placeholder="Enter city"
          value={formData.city}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>ZIP Code</label>

        <input
          type="text"
          name="zip"
          placeholder="Enter ZIP code"
          value={formData.zip}
          onChange={handleChange}
        />
      </div>

      <div className="button-group">

        <button onClick={prevStep}>
          Previous
        </button>

        <button onClick={nextStep}>
          Next
        </button>

      </div>

    </div>
  );
}

export default AddressInfo;