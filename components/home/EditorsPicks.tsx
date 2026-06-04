import ArticleCard from "./ArticleCard";
import Container from "@/components/ui/Container";
import { getArticles } from "@/lib/articles";

export default function EditorsPicks() {
  const articles = getArticles().slice(0, 4);

  return (
    <section className="py-16">
      <Container>
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold">Editor's Picks</h2>

          <button className="text-sm font-medium text-pink-600">
            View All
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              title={article.title}
              category={article.category}
              image={article.image}
              author={article.author}
              slug={article.slug}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
