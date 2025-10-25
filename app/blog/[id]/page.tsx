'use client';

import { useState } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useParams, useNavigate } from "react-router-dom";
import {
  Calendar,
  Eye,
  Heart,
  Share2,
  MessageCircle,
  ArrowLeft,
} from "lucide-react";

const mockPosts = [
  {
    id: "1",
    title: "The Future of Web Development: Trends to Watch in 2024",
    author: "Sarah Chen",
    category: "Technology",
    date: "Dec 15, 2024",
    views: 1234,
    excerpt: "Exploring the latest trends shaping the future of web development, from AI integration to new frameworks and tools.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    content: `
# Introduction

The landscape of web development is constantly evolving, with new technologies and methodologies emerging at a rapid pace. In this comprehensive guide, we'll explore the key trends that are shaping the future of web development in 2024.

## AI-Powered Development

Artificial Intelligence is revolutionizing how we build web applications. From code completion tools to automated testing frameworks, AI is becoming an integral part of the developer workflow.

### Key Benefits:
- Faster development cycles
- Improved code quality
- Enhanced user experiences

## Modern Frameworks

React, Vue, and Svelte continue to dominate the frontend landscape, while new frameworks are pushing the boundaries of what's possible in web development.

## Conclusion

The future of web development is bright, with exciting innovations on the horizon. Stay curious, keep learning, and embrace the changes ahead.
    `,
  },
];

export default function BlogPost() {
  const { id } = useParams();
  const [comment, setComment] = useState("");
  const [likes, setLikes] = useState(42);
  const [isLiked, setIsLiked] = useState(false);

  const post = mockPosts.find((p) => p.id === id) || mockPosts[0];

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Image */}
        <div className="relative h-[50vh] overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-6 left-6 bg-card/80 backdrop-blur-sm hover:bg-card"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-4xl px-4 -mt-32 relative z-10">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card rounded-2xl shadow-xl border border-border/50 overflow-hidden"
          >
            <div className="p-8 md:p-12">
              {/* Header */}
              <div className="space-y-4 mb-8">
                <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                  {post.category}
                </Badge>

                <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                  {post.title}
                </h1>

                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-gradient-primary text-white">
                        {post.author.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-foreground">{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    <span>{post.views}</span>
                  </div>
                </div>
              </div>

              <Separator className="my-8" />

              {/* Actions */}
              <div className="flex items-center gap-4 mb-8">
                <Button
                  variant="outline"
                  size="sm"
                  className={`gap-2 ${isLiked ? "text-destructive border-destructive" : ""}`}
                  onClick={handleLike}
                >
                  <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
                  {likes}
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <MessageCircle className="h-4 w-4" />
                  12
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={handleShare}
                >
                  <Share2 className="h-4 w-4" />
                  Share
                </Button>
              </div>

              {/* Content */}
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                  {post.excerpt}
                </p>
                
                <div className="space-y-6 text-foreground leading-relaxed">
                  {post.content.split('\n\n').map((paragraph, idx) => {
                    if (paragraph.startsWith('# ')) {
                      return <h2 key={idx} className="text-3xl font-bold mt-8 mb-4">{paragraph.slice(2)}</h2>;
                    }
                    if (paragraph.startsWith('## ')) {
                      return <h3 key={idx} className="text-2xl font-bold mt-6 mb-3">{paragraph.slice(3)}</h3>;
                    }
                    if (paragraph.startsWith('### ')) {
                      return <h4 key={idx} className="text-xl font-semibold mt-4 mb-2">{paragraph.slice(4)}</h4>;
                    }
                    if (paragraph.startsWith('- ')) {
                      return <li key={idx} className="ml-6">{paragraph.slice(2)}</li>;
                    }
                    return <p key={idx} className="mb-4">{paragraph}</p>;
                  })}
                </div>
              </div>

              <Separator className="my-12" />

              {/* Collaborators Section */}
              <div className="space-y-4 mb-12">
                <h3 className="text-2xl font-bold">Collaborators</h3>
                <div className="flex flex-wrap gap-4">
                  {[
                    { name: "Sarah Chen", role: "Author", initials: "SC" },
                    { name: "John Doe", role: "Editor", initials: "JD" },
                    { name: "Alice Kim", role: "Contributor", initials: "AK" },
                  ].map((collaborator, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center gap-3 bg-muted/50 rounded-lg p-3 pr-6 border border-border/50 hover:shadow-md transition-shadow"
                    >
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-gradient-primary text-white">
                          {collaborator.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-sm">{collaborator.name}</p>
                        <p className="text-xs text-muted-foreground">{collaborator.role}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <Separator className="my-12" />

              {/* Comments Section */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold">Comments (12)</h3>

                <div className="space-y-4">
                  <Textarea
                    placeholder="Add a comment..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="resize-none"
                    rows={4}
                  />
                  <div className="flex justify-end">
                    <Button className="bg-gradient-primary">
                      Post Comment
                    </Button>
                  </div>
                </div>

                {/* Mock Comments */}
                <div className="space-y-6 mt-8">
                  {[1, 2].map((_, idx) => (
                    <div key={idx} className="flex gap-4">
                      <Avatar>
                        <AvatarFallback className="bg-muted">
                          {idx === 0 ? "JD" : "AK"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">
                            {idx === 0 ? "John Doe" : "Alice Kim"}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            2 hours ago
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Great article! This really helped me understand the
                          latest trends in web development.
                        </p>
                        <Button variant="ghost" size="sm" className="h-auto p-0 text-xs">
                          Reply
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        </div>

        <div className="h-16" />
      </main>

      <Footer />
    </div>
  );
}