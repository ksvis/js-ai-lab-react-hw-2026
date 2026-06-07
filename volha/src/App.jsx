import "./App.css";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import { useFeedbackManager } from "./hooks/useFeedbackManager";

function App() {
  const {
    feedbacks,
    addFeedback,
    deleteFeedback,
    editFeedback,
  } = useFeedbackManager();

  return (
    <div className="app">
      <h1 className="title">Feedback Manager</h1>

      <FeedbackForm addFeedback={addFeedback} />

      <FeedbackList
        feedbacks={feedbacks}
        deleteFeedback={deleteFeedback}
        editFeedback={editFeedback}
      />
    </div>
  );
}

export default App;