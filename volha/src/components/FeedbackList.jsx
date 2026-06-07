import { useState } from "react";

const FeedbackList = ({
  feedbacks,
  deleteFeedback,
  editFeedback,
}) => {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const handleEditClick = (id, text) => {
    setEditingId(id);
    setEditText(text);
  };

  const handleSave = (id) => {
    if (!editText.trim()) return;

    editFeedback(id, editText.trim());
    setEditingId(null);
    setEditText("");
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditText("");
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Delete this feedback?"
    );

    if (confirmed) {
      deleteFeedback(id);
    }
  };

  if (!feedbacks.length) {
    return (
      <p className="empty-message">
        No feedback yet.
      </p>
    );
  }

  return (
    <div className="feedback-list">
      {feedbacks.map(({ id, text }) => (
        <div key={id} className="feedback-card">
          {editingId === id ? (
            <>
              <input
                value={editText}
                onChange={(e) =>
                  setEditText(e.target.value)
                }
              />

              <div className="card-buttons">
                <button
                  className="edit-btn"
                  onClick={() => handleSave(id)}
                >
                  Save
                </button>

                <button
                  className="delete-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <p>{text}</p>

              <div className="card-buttons">
                <button
                  className="edit-btn"
                  onClick={() =>
                    handleEditClick(id, text)
                  }
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    handleDelete(id)
                  }
                >
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default FeedbackList;