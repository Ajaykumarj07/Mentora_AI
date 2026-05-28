import { Outlet, Link } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen bg-[#050816] text-white">

      <aside className="w-64 bg-black/30 border-r border-white/10 p-6">
        <h1 className="text-2xl font-bold mb-10">
          Mentora AI
        </h1>

        <nav className="flex flex-col gap-4">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/chatbot">AI Chatbot</Link>
          <Link to="/notes">Notes</Link>
          <Link to="/quiz-generator">Quiz Generator</Link>
          <Link to="/settings">Settings</Link>
          <Link to="/profile">Profile</Link>
        </nav>
      </aside>

      <main className="flex-1 p-8">
        <Outlet />
      </main>

    </div>
  );
};

export default DashboardLayout;