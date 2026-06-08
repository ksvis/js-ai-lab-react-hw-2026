import { memo } from 'react';

const MenteeCard = memo(({ mentee, handleSelect, isSelected }) => {
  console.log('MenteeCard rendered:', mentee.name);
  return (
    <li
      className={`flex items-center justify-between px-4 py-3 rounded-[10px] border list-none cursor-pointer transition-colors duration-150
        ${isSelected ? 'bg-blue-50 border-blue-200' : 'border-gray-200 hover:bg-gray-50'}`}
      onClick={() => handleSelect(mentee.id)}
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-violet-100 text-violet-900 flex items-center justify-center text-sm font-medium shrink-0">
          {mentee.initials}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-900 m-0">{mentee.name}</p>
          <p className="text-xs text-gray-500 m-0">{mentee.track}</p>
        </div>
      </div>
      <div className="text-sm font-medium px-2.5 py-1 rounded-full bg-green-100 text-green-800">
        {mentee.score ?? "—"}
      </div>
    </li>
  );
});

export default MenteeCard;
