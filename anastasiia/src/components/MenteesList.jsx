import MenteeCard from "./MenteeCard";


const MenteesList = ({ mentees}) => {
  return (
    <ul className="flex flex-col gap-2 p-0 m-0 list-none">
      {mentees.map((mentee) => (
        <MenteeCard
          key={mentee.id}
          mentee={mentee}
        
        />
      ))}
    </ul>
  );
};

export default MenteesList;