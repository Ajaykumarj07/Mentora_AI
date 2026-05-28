import { motion } from 'framer-motion';
import { BookOpen, CheckCircle, Clock, Zap, Target, BookMarked, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const Dashboard = () => {
  const recentActivities = [
    { id: 1, type: 'quiz', title: 'Machine Learning Basics', score: '92%', time: '2h ago', icon: Target, color: 'text-green-400', bg: 'bg-green-400/10' },
    { id: 2, type: 'note', title: 'Cellular Respiration Summary', status: 'Generated', time: '5h ago', icon: BookMarked, color: 'text-primary-base', bg: 'bg-primary-base/10' },
    { id: 3, type: 'chat', title: 'Calculus Derivatives Help', status: 'Resolved', time: '1d ago', icon: Zap, color: 'text-accent-base', bg: 'bg-accent-base/10' },
  ];

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      className="max-w-7xl mx-auto space-y-8 pb-12"
    >
      {/* Header */}
      <motion.div variants={fadeIn} className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Dashboard</h1>
          <p className="text-text-secondary">Welcome back! Here's an overview of your learning progress.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/chatbot" className="btn-primary py-2 px-4 text-sm flex items-center gap-2">
            <Zap size={16} /> New Chat
          </Link>
          <Link to="/quiz-generator" className="btn-secondary py-2 px-4 text-sm flex items-center gap-2">
            <BookOpen size={16} /> Generate Quiz
          </Link>
        </div>
      </motion.div>

      {/* Stats Row */}
      <motion.div variants={fadeIn} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Topics Mastered', value: '12', icon: CheckCircle, trend: '+3 this week' },
          { label: 'Study Hours', value: '34.5', icon: Clock, trend: '+4.2% vs last week' },
          { label: 'Average Score', value: '88%', icon: Target, trend: '+2% vs last week' },
          { label: 'Current Streak', value: '5 Days', icon: TrendingUp, trend: 'Keep it up!' },
        ].map((stat, i) => (
          <div key={i} className="glass-panel p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-surface border border-white/10 flex items-center justify-center text-primary-base">
                <stat.icon size={20} />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
            <p className="text-text-secondary font-medium text-sm mb-2">{stat.label}</p>
            <p className="text-xs text-text-muted">{stat.trend}</p>
          </div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <motion.div variants={fadeIn} className="lg:col-span-2 space-y-8">
          {/* Quick Actions / Recommended */}
          <div className="glass-panel p-6">
            <h2 className="text-lg font-bold text-white mb-4">Recommended for You</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-border rounded-xl p-4 bg-surface hover:bg-white/5 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded bg-primary-base/20 text-primary-base flex items-center justify-center">
                    <BookOpen size={16} />
                  </div>
                  <h4 className="font-semibold text-white group-hover:text-primary-base transition-colors">Review Calculus</h4>
                </div>
                <p className="text-sm text-text-secondary">Based on your recent quiz scores, reviewing derivatives is recommended.</p>
              </div>
              <div className="border border-border rounded-xl p-4 bg-surface hover:bg-white/5 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded bg-accent-base/20 text-accent-base flex items-center justify-center">
                    <Target size={16} />
                  </div>
                  <h4 className="font-semibold text-white group-hover:text-accent-base transition-colors">Take History Quiz</h4>
                </div>
                <p className="text-sm text-text-secondary">You generated notes for WWII yesterday. Ready to test your knowledge?</p>
              </div>
            </div>
          </div>

          {/* Activity Chart Placeholder */}
          <div className="glass-panel p-6 min-h-[300px] flex flex-col">
            <h2 className="text-lg font-bold text-white mb-4">Learning Velocity</h2>
            <div className="flex-1 border border-dashed border-border rounded-xl flex items-center justify-center bg-surface/50">
              <p className="text-text-muted text-sm">Chart visualization will be implemented here</p>
            </div>
          </div>
        </motion.div>

        {/* Sidebar / Feed */}
        <motion.div variants={fadeIn} className="space-y-8">
          <div className="glass-panel p-6">
            <h2 className="text-lg font-bold text-white mb-6">Recent Activity</h2>
            <div className="space-y-6">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex gap-4">
                  <div className={`mt-1 w-8 h-8 rounded-full ${activity.bg} ${activity.color} flex items-center justify-center shrink-0`}>
                    <activity.icon size={14} />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-white">{activity.title}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-semibold text-text-secondary">
                        {activity.score || activity.status}
                      </span>
                      <span className="text-xs text-text-muted">&bull; {activity.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2 border border-border rounded-lg text-sm font-medium text-text-secondary hover:text-white hover:bg-surface transition-colors">
              View All Activity
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
