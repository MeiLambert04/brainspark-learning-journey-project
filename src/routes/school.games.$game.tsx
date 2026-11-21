import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageBackLink, PageTitle } from "@/components/layout/PageTitle";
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
    <div className="interior-frame interior-frame-reading">
      <PageTitle
        title={t(game.title)}
        icon={<game.Icon />}
        description={t(game.summary)}
        back={
          <PageBackLink to="/categories/$category" params={{ category: "school" }}>
            {t({ en: "Back to School", es: "Volver a Escuela" })}
          </PageBackLink>
        }
      />
      {grade ? (
        <SchoolGame key={`${id}-${grade}`} game={id} grade={grade} />
      ) : (
        <Link
          to="/grades"
          className="page-action"
        >
          {t({ en: "Pick a grade to play", es: "Elige un grado para jugar" })}
        </Link>
      )}
    </div>
  );
}
