import { useMemo, useState } from "react";
import { Target } from "lucide-react";
import { motion } from "framer-motion";

import Card from "../ui/card/Card";
import MissionItem from "./MissionItem";

const initialMissions = [
  {
    id: 1,
    title: "Finish Deep Work",
    category: "Priority",
    completed: true,
  },
  {
    id: 2,
    title: "Drink 700ml Water",
    category: "Health",
    completed: false,
  },
  {
    id: 3,
    title: "Walk 3000 Steps",
    category: "Recovery",
    completed: false,
  },
];

const MissionCard = () => {
  const [missions, setMissions] = useState(initialMissions);

  const completedCount = useMemo(
    () => missions.filter((mission) => mission.completed).length,
    [missions]
  );

  const progress =
    missions.length === 0
      ? 0
      : (completedCount / missions.length) * 100;

  const handleToggle = (id) => {
    setMissions((currentMissions) =>
      currentMissions.map((mission) =>
        mission.id === id
          ? {
              ...mission,
              completed: !mission.completed,
            }
          : mission
      )
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.3 }}
    >
      <Card className="h-full">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Target
                size={18}
                className="text-cyan-400"
              />

              <h2 className="text-lg font-semibold text-white">
                Today's Mission
              </h2>
            </div>

            <p className="mt-2 text-sm text-zinc-500">
              These actions will have the biggest impact today.
            </p>
          </div>

          <span className="text-sm text-zinc-500">
            {completedCount} / {missions.length}
          </span>
        </div>

        <div className="mt-6 space-y-1">
          {missions.map((mission) => (
            <MissionItem
              key={mission.id}
              mission={mission}
              onToggle={handleToggle}
            />
          ))}
        </div>

        <div className="mt-6">
          <div className="h-1 overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4 }}
              className="h-full rounded-full bg-cyan-400"
            />
          </div>

          <p className="mt-2 text-xs text-zinc-500">
            {completedCount === missions.length
              ? "All missions completed. Excellent work."
              : `${missions.length - completedCount} mission${
                  missions.length - completedCount === 1
                    ? ""
                    : "s"
                } remaining`}
          </p>
        </div>
      </Card>
    </motion.div>
  );
};

export default MissionCard;