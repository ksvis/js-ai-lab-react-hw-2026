import { Feedback } from './Feedback';

export const FeedbackList = ({ feedbacks, onEdit, onDelete }) => {
  return (
    <ul className="w-full flex flex-col list-none p-0 m-0">
      {feedbacks.map((elem) => (
        <Feedback
          item={elem}
          key={elem.id}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};
