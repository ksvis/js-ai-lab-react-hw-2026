import { useState, useCallback, useMemo } from "react";
import MenteesList from "./components/MenteesList";
import SearchBar from "./components/SearchBar";
import { MENTEES } from "./data";
import FeedbackPanel from "./components/FeedbackPanel";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const selectedMentee = MENTEES.find((m) => m.id === selectedId) ?? null;
  const filteredMentees = useMemo(
    () =>
      MENTEES.filter((mentee) =>
        mentee.name.toLowerCase().includes(searchTerm.trim().toLowerCase()),
      ),
    [searchTerm],
  );
  const withScore = MENTEES.filter((m) => m.score !== null);
  const avgScore = (
    withScore.reduce((sum, m) => sum + m.score, 0) / withScore.length
  ).toFixed(1);

  const handleSelect = useCallback((id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  }, []);

  function onChangeSearchTerm(e) {
    setSearchTerm(e.target.value);
  }

  return (
    <div className="min-h-screen bg-[#ffe4c420] font-sans">
      <header className="max-w-[70%] mx-auto pt-12">
        <h1 className="text-xl font-medium">Mentor dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">{MENTEES.length} mentees</p>
      </header>

      <main className="max-w-[70%] mx-auto mt-8 flex flex-col gap-5">
        <SearchBar
          searchTerm={searchTerm}
          onChangeSearchTerm={onChangeSearchTerm}
        />

        <section className="grid grid-cols-2 gap-3">
          <div className="border border-gray-200 rounded-xl bg-[#5a685610] p-5 flex flex-col gap-1">
            <p className="text-xs text-gray-500">Total members</p>
            <h2 className="text-2xl font-medium">{MENTEES.length}</h2>
          </div>
          <div className="border border-gray-200 rounded-xl bg-[#5a685610] p-5 flex flex-col gap-1">
            <p className="text-xs text-gray-500">Avg. score</p>
            <h2 className="text-2xl font-medium">{avgScore}</h2>
          </div>
        </section>

        <MenteesList mentees={filteredMentees} handleSelect={handleSelect} selectedId={selectedId}/>
        {selectedMentee && <FeedbackPanel mentee={selectedMentee} />}
      </main>
    </div>
  );
}

export default App;
