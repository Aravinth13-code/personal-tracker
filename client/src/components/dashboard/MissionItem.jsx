import { Circle, CircleCheck } from "lucide-react";
import { motion } from "framer-motion";

const MissionItem = ({ mission, onToggle }) => {
  return (
    <motion.button
      type="button"
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onToggle(mission.id)}
      className="flex w-full items-center gap-4 rounded-xl px-3 py-3 text-left transition-colors hover:bg-white/[0.03]"
    >
      <div className="shrink-0">
        {mission.completed ? (
          <CircleCheck
            size={22}
            className="text-emerald-400"
          />
        ) : (
          <Circle
            size={22}
            className="text-zinc-600 transition-colors group-hover:text-cyan-400"
          />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p
          className={`text-sm font-medium transition-all ${
            mission.completed
              ? "text-zinc-500 line-through"
              : "text-zinc-200"
          }`}
        >
          {mission.title}
        </p>

        <p className="mt-1 text-xs text-zinc-500">
          {mission.category}
        </p>
      </div>
    </motion.button>
  );
};

export default MissionItem;