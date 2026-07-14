import { motion } from "framer-motion";
import { Sparkles, TrendingUp } from "lucide-react";
import Card from "../ui/Card";

const HighlightCard = ({ data }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.2 }}
      className="h-full"
    >
      <Card
        variant="glass"
        padding="lg"
        className="relative flex h-full min-h-[340px] flex-col items-center justify-center overflow-hidden"
      >
        {/* Background Glow */}
        <div className="absolute inset-0">
          <div className="absolute top-8 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[90px]" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center">

          <div className="mb-6 rounded-full border border-cyan-400/20 bg-cyan-400/10 p-3">
            <Sparkles
              size={24}
              className="text-cyan-300"
            />
          </div>

          <motion.h2
            initial={{ scale: .8 }}
            animate={{ scale: 1 }}
            transition={{
              delay: .35,
              duration: .4
            }}
            className="text-7xl font-bold tracking-tight text-white"
          >
            {data.score}
          </motion.h2>

          <p className="mt-2 text-lg font-medium text-zinc-300">
            Daily Score
          </p>

          <div className="mt-6 flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2">
            <TrendingUp
              size={18}
              className="text-emerald-400"
            />

            <span className="text-sm font-medium text-emerald-300">
              {data.trend} this week
            </span>
          </div>

          <p className="mt-8 text-center text-sm text-zinc-500">
            Highest score in the last 14 days
          </p>

        </div>

      </Card>
    </motion.div>
  );
};

export default HighlightCard;