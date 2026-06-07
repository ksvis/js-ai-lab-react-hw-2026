import { useState } from "react";

const FeedbackForm = ({ addFeedback }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    addFeedback(text);
    setText("");
  };

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Write feedback..."
        value={text}
        maxLength={200}
        autoFocus
        onChange={(e) => setText(e.target.value)}
      />

      <button type="submit" disabled={!text.trim()}>
        Add
      </button>
    </form>
  );
};

export default FeedbackForm;