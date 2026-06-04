import Container from "@/components/ui/Container";
import Image from "next/image";
import { getFeaturedArticles } from "@/lib/articles";

export default function TopStories() {
  const stories = getFeaturedArticles();

  return (
    <section className="py-12">
      <Container>
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Top Stories</h2>

          <button className="text-sm font-medium text-pink-600">
            View All
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {stories.map((story) => (
            <article
              key={story.id}
              className="overflow-hidden rounded-2xl"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-4">
                <p className="mb-2 text-xs font-semibold uppercase text-pink-600">
                  {story.category}
                </p>

                <h3 className="line-clamp-2 text-lg font-bold">
                  {story.title}
                </h3>

                <p className="mt-3 text-sm opacity-70">{story.author}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
