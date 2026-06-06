import { useState } from 'react';
import { useFeedbackManager } from './hooks/useFeedbackManager';
import { Form } from './components/Form';
import { FeedbackList } from './components/FeedbackList';
import './App.css';

function App() {
  const { feedbacks, addFeedback, editFeedback, deleteFeedback } = useFeedbackManager();
  return (
    <div className="w-full max-w-md mx-auto px-4 py-10 overflow-x-hidden">
      <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight text-center mb-6">
        Feedback Manager
      </h1>
      <Form onAdd={addFeedback} />
      <FeedbackList
        feedbacks={feedbacks}
        onDelete={deleteFeedback}
        onEdit={editFeedback}
      />
    </div>
  );
}

export default App;
