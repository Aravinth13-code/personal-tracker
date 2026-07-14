import { cva } from "class-variance-authority";
import { cn } from "../../../lib/cn";

const cardVariants = cva(
  [
    "rounded-[20px]",
    "border",
    "backdrop-blur-xl",
    "transition-all",
    "duration-300",
    "overflow-hidden",
  ],
  {
    variants: {
      variant: {
        default:
          "bg-[#171A1D]/80 border-white/5",

        interactive:
          "bg-[#171A1D]/80 border-white/5 hover:-translate-y-1 hover:border-cyan-400/20 hover:shadow-[0_0_30px_rgba(20,184,255,0.08)]",

        hero:
          "bg-[#1D2228]/90 border-purple-400/10 shadow-[0_0_40px_rgba(124,108,255,0.08)]",

        glass:
          "bg-white/5 border-white/10 backdrop-blur-2xl",
      },

      padding: {
        none: "",
        sm: "p-4",
        md: "p-6",
        lg: "p-8",
      },
    },

    defaultVariants: {
      variant: "default",
      padding: "md",
    },
  }
);

const Card = ({ children, variant, padding, className }) => {
  return (
    <div
      className={cn(
        cardVariants({
          variant,
          padding,
        }),
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;