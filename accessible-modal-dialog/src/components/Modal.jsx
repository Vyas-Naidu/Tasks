import { useEffect, useRef } from "react";
import Overlay from "./Overlay";
import "../styles/Modal.css";

function Modal({
  title,
  children,
  onClose,
  onContinue,
}) {
  const modalRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener(
      "keydown",
      handleEscape
    );

    modalRef.current?.focus();

    return () => {
      document.body.style.overflow = "auto";

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [onClose]);

  return (
    <>
      <Overlay />

      <div className="modal-container">
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          tabIndex="-1"
          ref={modalRef}
        >
          <button
            className="close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>

          <h2 id="modal-title">{title}</h2>

          <div className="modal-content">
            {children}
          </div>

          <div className="modal-actions">
            <button
              className="continue-btn"
              onClick={onContinue}
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Modal;