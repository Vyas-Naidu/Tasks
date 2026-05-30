import { useState } from "react";
import users from "./data/users";
import DataTable from "./components/DataTable";
import Pagination from "./components/Pagination";

function App() {
  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 5;

  const totalPages = Math.ceil(
    users.length / rowsPerPage
  );

  const startIndex =
    (currentPage - 1) * rowsPerPage;

  const endIndex =
    startIndex + rowsPerPage;

  const currentUsers =
    users.slice(startIndex, endIndex);

  const handleNext = () => {
    setCurrentPage((prev) => prev + 1);
  };

  const handlePrevious = () => {
    setCurrentPage((prev) => prev - 1);
  };

  return (
  <div className="app-container">
    <h1 className="app-title">
      User Management
    </h1>

    <DataTable users={currentUsers} />

    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      handleNext={handleNext}
      handlePrevious={handlePrevious}
    />
  </div>
);
}

export default App;