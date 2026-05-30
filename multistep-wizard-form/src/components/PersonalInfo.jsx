function PersonalInfo({
  formData,
  handleChange,
  nextStep
}) {

  return (
    <div className="form-step">

      <h2>Personal Information</h2>

      <div className="form-group">
        <label>Name</label>

        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Email</label>

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Phone</label>

        <input
          type="text"
          name="phone"
          placeholder="Enter phone number"
          value={formData.phone}
          onChange={handleChange}
        />
      </div>

      <div className="button-group">
        <button onClick={nextStep}>
          Next
        </button>
      </div>

    </div>
  );
}

export default PersonalInfo;