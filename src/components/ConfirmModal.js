export default function ConfirmModal({ show, onClose, onConfirm, message }) {
  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <p>{message || "Are you sure?"}</p>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
          <button
            style={{ backgroundColor: "#e74c3c", color: "#fff", padding: "0.5rem 1rem", borderRadius: "6px", border: "none" }}
            onClick={onConfirm}
          >
            Yes
          </button>
          <button
            style={{ padding: "0.5rem 1rem", borderRadius: "6px", border: "none", cursor: "pointer" }}
            onClick={onClose}
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
}
