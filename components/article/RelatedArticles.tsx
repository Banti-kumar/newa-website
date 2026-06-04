import Link from "next/link";
import { getArticles } from "@/lib/articles";

interface Props {
  currentSlug: string;
}

export default function RelatedArticles({ currentSlug }: Props) {
  const related = getArticles()
    .filter((article) => article.slug !== currentSlug)
    .slice(0, 3);

  return (
    <section className="mt-20 border-t pt-12">
      <h2 className="mb-6 text-2xl font-bold">Related Articles</h2>

      <div className="grid gap-6 md:grid-cols-3">
        {related.map((article) => (
          <Link
            key={article.id}
            href={`/article/${article.slug}`}
            className="
              rounded-xl
              border
              p-4
              transition
              hover:-translate-y-1
            "
          >
            <p className="text-xs font-semibold uppercase text-pink-600">
              {article.category}
            </p>

            <h3 className="mt-2 font-bold">{article.title}</h3>

            <p className="mt-2 text-sm opacity-70">{article.author}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
