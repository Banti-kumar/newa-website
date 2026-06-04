import { articles } from "@/data/articles";

export const getArticles = () => {
  return articles;
};

export const getFeaturedArticles = () => {
  return articles.filter((article) => article.featured);
};

export const getArticleBySlug = (slug: string) => {
  return articles.find((article) => article.slug === slug);
};
