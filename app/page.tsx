import BreakingNews from "@/components/home/BreakingNews";
import EditorsPicks from "@/components/home/EditorsPicks";
import FeaturedStory from "@/components/home/FeaturedStory";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import TopStories from "@/components/home/TopStories";

export default function Home() {
  return (
    <>
      <Header />
      <FeaturedStory />
      <TopStories />
      <BreakingNews />
      <EditorsPicks />
      <Footer />
    </>
  );
}
