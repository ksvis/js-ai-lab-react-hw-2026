const SearchBar = ({ searchTerm, onChangeSearchTerm }) => {
  console.log('SearchBar rendered');
  return (
    <div className="flex gap-2">
      <input
        type="text"
        className="flex-1 px-4 py-2 border border-[#635f5b57] rounded-md outline-none focus:border-[#3f3c3957]"
        placeholder="Search mentees..."
        value={searchTerm}
        onChange={onChangeSearchTerm}
      />
    </div>
  );
};
export default SearchBar;
