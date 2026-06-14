import { useState } from 'react';
import { Card } from './Card';
import { FeedbackEdit } from './FeedbackEdit';
import { FeedbackView } from './FeedbackView';

export const Feedback = ({ item, onEdit, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);

  return isEditing ? (
    <FeedbackEdit
      item={item}
      onSave={(newText, newAuthor) => {
        onEdit(item.id, newText, newAuthor);
        setIsEditing(false);
      }}
      onCancel={() => setIsEditing(false)}
    />
  ) : (
    <FeedbackView
      item={item}
      onEditClick={() => setIsEditing(true)}
      onDelete={onDelete}
    />
  );
};
