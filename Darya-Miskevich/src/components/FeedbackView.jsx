import { Card } from './Card';

export const FeedbackView = ({ item, onDelete, onEditClick }) => {
  return (
    <Card className="flex items-start justify-between gap-4">
      <span className="text-xs font-semibold italic text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md uppercase">
        {item.author}
      </span>
      <p className="flex-1 min-w-0 text-slate-700 font-medium whitespace-pre-wrap break-words ">
        {item.text}
      </p>
      <div className="flex gap-1 shrink-0 pt-0.5">
        <button
          onClick={onEditClick}
          className="p-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 rounded-md  cursor-pointer"
          title="Edit feedback"
        >
          ✎
        </button>
        <button
          onClick={() => onDelete(item.id)}
          className="p-2 text-sm font-semibold text-rose-600 hover:bg-rose-50 rounded-md  cursor-pointer"
          title="Delete feedback"
        >
          ✖
        </button>
      </div>
    </Card>
  );
};
