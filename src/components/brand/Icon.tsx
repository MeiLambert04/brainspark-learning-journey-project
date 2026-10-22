import { BookOpen, Coins, Cog, Gamepad2, Images, Leaf, Palette, Route, Telescope, Sparkles, type LucideProps } from "lucide-react";

const MAP = { BookOpen, Coins, Cog, Gamepad2, Images, Leaf, Palette, Route, Telescope };

export function CategoryIcon({ name, ...props }: { name: string } & LucideProps) {
  const C = MAP[name as keyof typeof MAP] ?? Sparkles;
  return <C {...props} />;
}
