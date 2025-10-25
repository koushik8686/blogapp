import { motion } from "framer-motion";
import { Eye, BookOpen, ThumbsUp, ThumbsDown, MessageCircle, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface BlogCardProps {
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
  featured?: boolean;
}

const tagColors = [
  "bg-red-500/10 text-red-700 border-red-500/30 dark:text-red-300 dark:border-red-300/30",
  "bg-yellow-500/10 text-yellow-700 border-yellow-500/30 dark:text-yellow-300 dark:border-yellow-300/30",
  "bg-indigo-500/10 text-indigo-700 border-indigo-500/30 dark:text-indigo-300 dark:border-indigo-300/30",
  "bg-blue-500/10 text-blue-700 border-blue-500/30 dark:text-blue-300 dark:border-blue-300/30",
  "bg-green-500/10 text-green-700 border-green-500/30 dark:text-green-300 dark:border-green-300/30",
  "bg-purple-500/10 text-purple-700 border-purple-500/30 dark:text-purple-300 dark:border-purple-300/30",
];


export function BlogCard({
  id,
  title,
  author,
  tags,
  date,
  views,
  excerpt,
  image,
  wordCount,
  readTime,
  likes,
  dislikes,
  comments,
  featured = false,
}: BlogCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.01, y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <a href={`/blog/${id}`}>
        <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer bg-card border border-border/50 h-full flex flex-col group">
          <div className="relative overflow-hidden aspect-video">
            <img 
              src={image} 
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            {featured && (
              <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground shadow-lg">
                Featured
              </Badge>
            )}
          </div>
          
          <CardContent className="p-5 flex-1 flex flex-col">
            <div className="flex items-center flex-wrap gap-2 mb-3">
              {tags.map((tag, index) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className={`${tagColors[index % tagColors.length]} text-xs border`}
                >
                  {tag}
                </Badge>
              ))}
              <span className="text-xs text-muted-foreground ml-auto">{date}</span>
            </div>

            <h3 className="text-lg font-bold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
              {title}
            </h3>

            <p className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-1">
              {excerpt}
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{wordCount} words</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{readTime} min read</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Eye className="h-3.5 w-3.5" />
                  <span>{views}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border/50">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <ThumbsUp className="h-3.5 w-3.5" />
                    <span>{likes}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <ThumbsDown className="h-3.5 w-3.5" />
                    <span>{dislikes}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>{comments}</span>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">by {author}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </a>
    </motion.div>
  );
}