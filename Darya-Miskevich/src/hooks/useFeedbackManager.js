import { useReducer } from 'react';
import { v4 as uuidv4 } from 'uuid';

const initialState = [];

const feedbackReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_FEEDBACK':
      return [...state, { id: uuidv4(), text: action.payload.text, author: action.payload.author }];

    case 'EDIT_FEEDBACK':
      return state.map((el) =>
        el.id === action.payload.id
          ? { ...el, text: action.payload.text, author: action.payload.author }
          : el,
      );

    case 'DELETE_FEEDBACK':
      return state.filter((el) => el.id !== action.payload.id);

    default:
      return state;
  }
};

export const useFeedbackManager = () => {
  const [state, dispatch] = useReducer(feedbackReducer, initialState);

  const addFeedback = (text, author) => {
    dispatch({ type: 'ADD_FEEDBACK', payload: { text, author } });
  };

  const editFeedback = (id, text, author) => {
    dispatch({ type: 'EDIT_FEEDBACK', payload: { id, text, author } });
  };

  const deleteFeedback = (id) => {
    dispatch({ type: 'DELETE_FEEDBACK', payload: { id } });
  };

  return { feedbacks: state, addFeedback, editFeedback, deleteFeedback };
};
