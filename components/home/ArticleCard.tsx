import Image from "next/image";
import Link from "next/link";

interface ArticleCardProps {
  title: string;
  category: string;
  image: string;
  author: string;
  slug: string;
}

export default function ArticleCard({
  title,
  category,
  image,
  author,
  slug,
}: ArticleCardProps) {
  return (
    <Link href={`/article/${slug}`}>
      <article
        className="
          overflow-hidden
          rounded-2xl
          transition
          hover:-translate-y-1
        "
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
        }}
      >
        <div className="relative aspect-[16/10]">
          <Image src={image} alt={title} fill className="object-cover" />
        </div>

        <div className="p-4">
          <p className="mb-2 text-xs font-semibold uppercase text-pink-600">
            {category}
          </p>

          <h3 className="line-clamp-2 text-lg font-bold">{title}</h3>

          <p className="mt-3 text-sm opacity-70">{author}</p>
        </div>
      </article>
    </Link>
  );
}
