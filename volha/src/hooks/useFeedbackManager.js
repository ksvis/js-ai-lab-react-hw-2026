import { useReducer } from "react";
import { feedbackReducer } from "../reducers/feedbackReducer";

export const useFeedbackManager = () => {
  const [feedbacks, dispatch] = useReducer(
    feedbackReducer,
    []
  );

  const addFeedback = (text) => {
    dispatch({
      type: "ADD_FEEDBACK",
      payload: { text },
    });
  };

  const deleteFeedback = (id) => {
    dispatch({
      type: "DELETE_FEEDBACK",
      payload: { id },
    });
  };

  const editFeedback = (id, text) => {
    dispatch({
      type: "EDIT_FEEDBACK",
      payload: { id, text },
    });
  };

  return {
    feedbacks,
    addFeedback,
    deleteFeedback,
    editFeedback,
  };
};