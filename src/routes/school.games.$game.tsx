import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SCHOOL_GAMES, SchoolGame } from "@/components/learn/SchoolGames";
import { useProgress } from "@/lib/progress";

export const Route = createFileRoute("/school/games/$game")({
  loader: ({ params }) => {
    const game = SCHOOL_GAMES.find((item) => item.id === params.game);
    if (!game) throw notFound();
    return game.id;
  },
  component: SchoolGamePage,
});

function SchoolGamePage() {
  const id = Route.useLoaderData();
  const game = SCHOOL_GAMES.find((item) => item.id === id)!;
  const { grade, t } = useProgress();
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Link
        to="/categories/$category"
        params={{ category: "school" }}
        className="inline-flex items-center gap-2 font-semibold text-muted-foreground"
      >
        <ArrowLeft size={18} aria-hidden /> {t({ en: "Back to School", es: "Volver a Escuela" })}
      </Link>
      <h1 className="mt-5 text-3xl font-bold">{t(game.title)}</h1>
      <p className="mb-6 mt-2 text-muted-foreground">{t(game.summary)}</p>
      {grade ? (
        <SchoolGame key={`${id}-${grade}`} game={id} grade={grade} />
      ) : (
        <Link
          to="/grades"
          className="inline-block rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground"
        >
          {t({ en: "Pick a grade to play", es: "Elige un grado para jugar" })}
        </Link>
      )}
    </div>
  );
}
