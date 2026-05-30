function Review({
  formData,
  prevStep
}) {

  const handleSubmit = () => {

    alert("Form Submitted Successfully");

    console.log(formData);
  };

  return (
    <div className="review">

      <h2>Review Your Details</h2>

      <div className="review-item">
        <strong>Name:</strong>
        <span>{formData.name}</span>
      </div>

      <div className="review-item">
        <strong>Email:</strong>
        <span>{formData.email}</span>
      </div>

      <div className="review-item">
        <strong>Phone:</strong>
        <span>{formData.phone}</span>
      </div>

      <div className="review-item">
        <strong>Country:</strong>
        <span>{formData.country}</span>
      </div>

      <div className="review-item">
        <strong>City:</strong>
        <span>{formData.city}</span>
      </div>

      <div className="review-item">
        <strong>ZIP:</strong>
        <span>{formData.zip}</span>
      </div>

      <div className="review-item">
        <strong>Card Holder:</strong>
        <span>{formData.cardHolder}</span>
      </div>

      <div className="button-group">

        <button onClick={prevStep}>
          Previous
        </button>

        <button onClick={handleSubmit}>
          Submit
        </button>

      </div>

    </div>
  );
}

export default Review;