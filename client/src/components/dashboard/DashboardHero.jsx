import { motion } from "framer-motion";
import DailyBrief from "./DailyBrief";
import HighlightCard from "./HighlightCard";

const heroData = {
  greeting: "Good Evening",
  username: "Aravinth",
  subtitle: "Consistency beats intensity.",
  brief:
    "Today your focus is expected to improve because your sleep consistency increased this week.",
  biggestWin: "Better Sleep Consistency",
  score: 92,
  trend: "+12%",
};

const DashboardHero = () => {
  return (
    <section className="relative overflow-hidden">

      {/* Aurora Background */}

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 left-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="absolute top-10 right-20 h-72 w-72 rounded-full bg-violet-500/10 blur-[120px]" />

        <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: .45 }}
        className="relative z-10"
      >

        <h1 className="text-5xl font-semibold tracking-tight text-white">
          {heroData.greeting},{" "}
          <span className="text-cyan-300">
            {heroData.username} 👋
          </span>
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-zinc-400">
          {heroData.subtitle}
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">

          <div className="lg:col-span-2">

            <DailyBrief data={heroData} />

          </div>

          <HighlightCard data={heroData} />

        </div>

      </motion.div>

    </section>
  );
};

export default DashboardHero;