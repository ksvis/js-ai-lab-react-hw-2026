import MenteeCard from "./MenteeCard";
import { memo } from 'react';

const MenteesList = memo(({ mentees, handleSelect, selectedId }) => {
   console.log('MenteesList rendered');
  return (
    <ul className="flex flex-col gap-2 p-0 m-0 list-none">
      {mentees.map((mentee) => (
        <MenteeCard
          key={mentee.id}
          mentee={mentee}
        handleSelect={handleSelect}
isSelected={selectedId === mentee.id}
        />
      ))}
    </ul>
  );
});

export default MenteesList;