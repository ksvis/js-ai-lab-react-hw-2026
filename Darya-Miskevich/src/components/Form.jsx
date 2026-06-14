import { useState } from 'react';
import { ErrorMessage } from './ErrorMessage';

export const Form = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [error, setError] = useState(false);
  const [author, setAuthor] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() || !author.trim()) {
      setError(true);
      return;
    }
    onAdd(text, author);
    setText('');
    setAuthor('');
    setError(false);
  };

  const handleTextChange = (e) => {
    setText(e.target.value);
    if (error) setError(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full flex flex-col gap-3 mb-6"
    >
      <input
        type="text"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Your name"
        className="w-full px-4 py-2 border rounded-xl  text-slate-800 placeholder-slate-400  "
        required
      />
      <textarea
        type="text"
        value={text}
        onChange={handleTextChange}
        placeholder="Write your feedback..."
        className={`w-full h-28 px-4 py-3 border rounded-xl text-slate-800 placeholder-slate-400   ${
          error ? 'border-rose-500 ' : 'border-gray-600'
        }`}
      />
      {error && <ErrorMessage />}
      <button
        type="submit"
        className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl cursor-pointer"
      >
        Submit
      </button>
    </form>
  );
};
