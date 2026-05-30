import { useState } from "react";
import Modal from "./components/Modal";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const handleContinue = () => {
    alert("Continue clicked!");
    closeModal();
  };

  return (
    <div className="app">
      <h1>Accessible Modal Dialog</h1>

      <button className="open-btn" onClick={openModal}>
        Open Modal
      </button>

      {isOpen && (
        <Modal
          title="Welcome"
          onClose={closeModal}
          onContinue={handleContinue}
        >
          <p>This is an accessible reusable modal.</p>
        </Modal>
      )}
    </div>
  );
}

export default App;