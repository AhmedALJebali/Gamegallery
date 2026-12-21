import { posts } from "@/data/posts";
import FeaturedPost from "./_components/FeaturedPost";
import NewsHero from "./_components/NewsHero";
import PostCard from "./_components/PostCard";

export const metadata = { title: "News | GameGallery" };

const sidebarPosts = [...posts, ...posts, ...posts];

export default function NewsPage() {
  return (
    <main className="w-[80%] mx-auto px-4 py-8">
      <NewsHero />
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <div className="flex-1 flex flex-col gap-3">
          {posts.map((post) => (
            <FeaturedPost key={post.title} post={post} />
          ))}
        </div>
        <div className="flex flex-col gap-3">
          {sidebarPosts.map((post, i) => (
            <PostCard key={i} post={post} />
          ))}
        </div>
      </div>
    </main>
  );
}
