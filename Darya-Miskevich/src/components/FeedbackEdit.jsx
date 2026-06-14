import { useState } from 'react';
import { Card } from './Card';

export const FeedbackEdit = ({ item, onSave, onCancel }) => {
  const [editText, setEditText] = useState(item.text);
  const [editAuthor, setEditAuthor] = useState(item.author);

  return (
    <Card>
      <div className="flex flex-col w-full">
        <input
          value={editAuthor}
          onChange={(e) => setEditAuthor(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 focus:outline-none  focus:ring-2 focus:ring-indigo-500 rounded-md"
        />
        <textarea
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          className="w-full h-24 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 resize-none"
        />
        <div className="flex justify-end gap-2 mt-3">
          <button
            onClick={() => onSave(editText, editAuthor)}
            className="px-4 py-1.5 text-sm font-semibold rounded-md border border-gray-300  text-gray-700 hover:bg-gray-200 hover:border-gray-400 transition-all cursor-pointer"
          >
            Save
          </button>
          <button
            onClick={onCancel}
            className="px-4 py-1.5 text-sm font-semibold rounded-md border border-gray-300  text-gray-700 hover:bg-gray-200 hover:border-gray-400 transition-all cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </div>
    </Card>
  );
};
