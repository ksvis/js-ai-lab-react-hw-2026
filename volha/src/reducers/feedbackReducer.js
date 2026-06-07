export const feedbackReducer = (state, action) => {
  switch (action.type) {
    case "ADD_FEEDBACK": {
      const text = action.payload?.text?.trim();
      if (!text) return state;

      return [
        ...state,
        {
          id: crypto.randomUUID(),
          text,
        },
      ];
    }

    case "DELETE_FEEDBACK": {
      const id = action.payload?.id;
      if (!id) return state;

      return state.filter((item) => item.id !== id);
    }

    case "EDIT_FEEDBACK": {
      const id = action.payload?.id;
      const text = action.payload?.text?.trim();

      if (!id || !text) return state;

      return state.map((item) =>
        item.id === id ? { ...item, text } : item
      );
    }

    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
};