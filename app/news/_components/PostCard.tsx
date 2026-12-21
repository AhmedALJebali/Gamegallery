import Image from "next/image";
import type { Post } from "@/types";

const PostCard = ({ post }: { post: Post }) => {
  return (
    <article className="flex flex-col sm:flex-row items-center sm:items-start rounded-xl bg-white/5 sm:bg-transparent sm:px-6 py-4 max-w-xl w-full mx-auto gap-4">
      <Image
        src={post.imageUrl}
        alt={post.title}
        width={384}
        height={384}
        className="w-full sm:w-48 h-48 object-cover rounded-lg"
      />
      <div className="text-center sm:text-left">
        <div className="flex justify-center sm:justify-start items-center mb-3 sm:mb-5 gap-2">
          <span className="bg-pink-400 text-white rounded px-3 py-1 font-medium text-sm sm:text-base">{post.author}</span>
          <span className="text-gray-400 text-xs sm:text-sm font-medium">· {post.readTime}</span>
        </div>
        <h3 className="font-bold text-white text-base sm:text-lg leading-snug">{post.title}</h3>
      </div>
    </article>
  );
};

export default PostCard;
