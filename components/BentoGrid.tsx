import { motion } from "framer-motion";
import { BlogCard } from "./BlogCard";

interface BlogPost {
  id: string;
  title: string;
  author: string;
  tags: string[];
  date: string;
  views: number;
  excerpt: string;
  image: string;
  wordCount: number;
  readTime: number;
  likes: number;
  dislikes: number;
  comments: number;
}

interface BentoGridProps {
  posts: BlogPost[];
}

export function BentoGrid({ posts }: BentoGridProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {posts.slice(0, 6).map((post, index) => (
        <motion.div
          key={post.id}
          variants={item}
          className={`
            ${index === 0 ? "md:col-span-2" : ""}
          `}
        >
          <BlogCard
            id={post.id}
            title={post.title}
            author={post.author}
            tags={post.tags}
            date={post.date}
            views={post.views}
            excerpt={post.excerpt}
            image={post.image}
            wordCount={post.wordCount}
            readTime={post.readTime}
            likes={post.likes}
            dislikes={post.dislikes}
            comments={post.comments}
            featured={index === 0}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
