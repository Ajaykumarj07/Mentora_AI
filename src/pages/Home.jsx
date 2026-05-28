import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Brain, Sparkles, BookOpen, Target, Zap, Shield, ArrowRight, ChevronRight, Play } from 'lucide-react';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const Home = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-base/10 border border-primary-base/20 text-primary-base mb-8">
              <Sparkles size={16} />
              <span className="text-sm font-semibold tracking-wide uppercase">Introducing Mentora AI 2.0</span>
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-6xl md:text-8xl font-extrabold tracking-tight mb-8">
              Learn faster with <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-base via-secondary-base to-accent-base">
                Intelligent Tutors.
              </span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-xl text-text-secondary max-w-2xl mx-auto mb-12">
              The world's most advanced AI education platform. Generate personalized quizzes, get instant explanations, and master any subject in record time.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register" className="btn-primary w-full sm:w-auto text-lg px-8 py-4 flex items-center justify-center gap-2 group">
                Start Learning Free
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="btn-secondary w-full sm:w-auto text-lg px-8 py-4 flex items-center justify-center gap-2 group bg-surface/50 backdrop-blur-sm border-border hover:bg-surface">
                <Play size={20} className="text-text-secondary group-hover:text-white transition-colors" />
                Watch Demo
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Abstract 3D/Glowing UI Mockup */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 relative z-10"
        >
          <div className="relative rounded-2xl border border-white/10 bg-surface/40 backdrop-blur-2xl p-2 shadow-2xl overflow-hidden group">
            {/* Inner glow effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-primary-base/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            <div className="rounded-xl border border-white/5 bg-[#0B0E14] aspect-video relative overflow-hidden flex items-center justify-center">
              {/* Mockup Dashboard UI */}
              <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:32px_32px]"></div>
              
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-primary-base to-secondary-base flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(99,102,241,0.4)] animate-pulse">
                  <Brain size={40} className="text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-white mb-2">Neural Engine Active</h3>
                <p className="text-text-secondary">Processing student knowledge graphs...</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-border bg-surface/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Active Students', value: '100K+' },
              { label: 'Quizzes Generated', value: '5M+' },
              { label: 'Knowledge Graph', value: '99.9%' },
              { label: 'Learning Speed', value: '3x' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm font-medium text-text-secondary uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Unfair advantage for your education.</h2>
            <p className="text-xl text-text-secondary">Built on next-generation large language models, Mentora AI adapts to your learning style in real-time.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: 'Adaptive AI Tutor',
                description: 'Our proprietary neural engine identifies your knowledge gaps and creates a personalized curriculum.',
              },
              {
                icon: Target,
                title: 'Instant Quiz Generation',
                description: 'Upload any document or specify a topic, and instantly get high-quality assessment questions.',
              },
              {
                icon: Zap,
                title: 'Lightning Fast Explanations',
                description: 'Stuck on a concept? Get multi-layered explanations from ELI5 to post-graduate level instantly.',
              },
              {
                icon: BookOpen,
                title: 'Smart Notes Summarization',
                description: 'Automatically condense hours of lectures into beautifully formatted, high-yield study notes.',
              },
              {
                icon: Shield,
                title: 'Hallucination-Free',
                description: 'Grounded in verified academic databases to ensure every fact and explanation is 100% accurate.',
              },
              {
                icon: Sparkles,
                title: 'Interactive Visualizations',
                description: 'Complex topics are automatically converted into interactive diagrams and mental models.',
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="glass-panel p-8 relative group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-base/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="w-12 h-12 rounded-lg bg-surface border border-white/10 flex items-center justify-center mb-6 text-primary-base group-hover:text-white group-hover:bg-primary-base transition-colors duration-300">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-text-secondary leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-base/5"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-8">Ready to evolve?</h2>
          <p className="text-xl text-text-secondary mb-10 max-w-2xl mx-auto">
            Join thousands of students and professionals who are already learning at the speed of thought.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="btn-primary text-lg px-10 py-4">
              Get Started for Free
            </Link>
            <Link to="/login" className="text-text-secondary hover:text-white font-medium flex items-center gap-1 transition-colors">
              Sign in to your account <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="border-t border-border py-12 bg-background relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-primary-base" />
            <span className="font-bold text-white tracking-tight">Mentora AI</span>
          </div>
          <div className="text-sm text-text-muted">
            &copy; {new Date().getFullYear()} Mentora AI. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm font-medium text-text-secondary">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
