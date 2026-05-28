const Notes = () => {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Study Notes</h1>
        <p className="text-text-secondary">Manage and review your AI-generated notes.</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Placeholder notes */}
        <div className="bg-surface p-6 rounded-xl border border-white/10">
          <p className="text-text-secondary text-center">No notes found</p>
        </div>
      </div>
    </div>
  );
};

export default Notes;
