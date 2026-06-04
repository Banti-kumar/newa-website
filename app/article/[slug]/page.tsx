import Container from "@/components/ui/Container";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Image from "next/image";
import RelatedArticles from "@/components/article/RelatedArticles";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticleBySlug } from "@/lib/articles";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
      description: "The requested article could not be found.",
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;

  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section
        className="py-16 md:py-24"
        style={{
          background: "var(--gradient-hero)",
        }}
      >
        <Container>
          <div className="mx-auto max-w-4xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-pink-600">
              {article.category}
            </p>

            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              {article.title}
            </h1>

            <p className="mt-6 max-w-2xl text-lg opacity-80">
              {article.excerpt}
            </p>

            <div className="mt-8">
              <p className="font-semibold">{article.author}</p>

              <p className="text-sm opacity-60">{article.publishedAt}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Hero Image */}
      <section className="py-10">
        <Container>
          <div className="relative mx-auto aspect-[16/9] max-w-5xl overflow-hidden rounded-3xl">
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      {/* Article Content */}
      <section className="pb-20">
        <Container>
          <article className="mx-auto max-w-3xl text-lg leading-8">
            <div className="space-y-6 opacity-90">
              <p>{article.content}</p>

              <p>
                Artificial intelligence continues to reshape industries
                worldwide, creating new opportunities for businesses and
                individuals alike. Companies are investing heavily in
                automation, machine learning, and advanced analytics to gain a
                competitive advantage.
              </p>

              <p>
                Experts predict that AI-driven technologies will become even
                more integrated into everyday life over the next decade. From
                healthcare and education to finance and transportation, the
                impact of these innovations is expected to be significant.
              </p>

              <p>
                As adoption increases, organizations must also consider ethical
                concerns, privacy implications, and the need for responsible AI
                development. Balancing innovation with accountability will
                remain a key challenge.
              </p>

              <p>
                While challenges remain, the future of AI appears promising.
                Continued research and collaboration between governments,
                businesses, and academic institutions will play a vital role in
                shaping the next generation of intelligent systems.
              </p>
            </div>
          </article>

          {/* Related Articles */}
          <div className="mx-auto mt-20 max-w-5xl">
            <RelatedArticles currentSlug={article.slug} />
          </div>
        </Container>
      </section>
      <Footer />
    </>
  );
}
