import Container from "@/components/ui/Container";
import Image from "next/image";
import { getFeaturedArticles } from "@/lib/articles";

export default function FeaturedStory() {
  const article = getFeaturedArticles()[0];

  return (
    <section className="py-8 md:py-12">
      <Container>
        <div
          className="
            grid
            gap-8
            rounded-2xl
            p-6
            md:grid-cols-2
            md:p-8
          "
          style={{
            background: "var(--surface)",
          }}
        >
          {/* Content */}
          <div className="flex flex-col justify-center">
            <span
              className="
                mb-4
                w-fit
                rounded-full
                bg-pink-600
                px-3
                py-1
                text-xs
                font-semibold
                text-white
              "
            >
              {article.category.toUpperCase()}
            </span>

            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              {article.title}
            </h1>

            <p className="mt-4 text-base opacity-70">{article.excerpt}</p>

            <div className="mt-6">
              <p className="font-medium">{article.author}</p>

              <p className="text-sm opacity-60">{article.publishedAt}</p>
            </div>

            <button
              className="
                mt-6
                w-fit
                font-semibold
                text-pink-600
              "
            >
              Read More →
            </button>
          </div>

          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
