import MenteeCard from "./MenteeCard";


const MenteesList = ({ mentees, handleSelect}) => {
  return (
    <ul className="flex flex-col gap-2 p-0 m-0 list-none">
      {mentees.map((mentee) => (
        <MenteeCard
          key={mentee.id}
          mentee={mentee}
        handleSelect={handleSelect}

        />
      ))}
    </ul>
  );
};

export default MenteesList;