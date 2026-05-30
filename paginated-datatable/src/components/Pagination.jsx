import "../styles/Pagination.css";

function Pagination({
  currentPage,
  totalPages,
  handleNext,
  handlePrevious,
}) {
  return (
    <div className="pagination">
      <button
        onClick={handlePrevious}
        disabled={currentPage === 1}
      >
        Previous
      </button>

      <span className="page-info">
  Page {currentPage} of {totalPages}
</span>

      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;