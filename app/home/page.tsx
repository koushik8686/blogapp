'use client';

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BentoGrid } from "@/components/BentoGrid";
import { BlogCard } from "@/components/BlogCard";
import { BlogCardSkeleton } from "@/components/BlogCardSkeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, SlidersHorizontal, PenSquare, Grid3x3, List } from "lucide-react";
import Link from "next/link";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const mockPosts = [
  {
    id: "1",
    title: "The Future of Web Development: Trends to Watch in 2024",
    author: "Sarah Chen",
    tags: ["Technology", "Web Dev", "AI"],
    date: "Dec 15, 2024",
    views: 1234,
    excerpt: "Exploring the latest trends shaping the future of web development, from AI integration to new frameworks and tools.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    wordCount: 1850,
    readTime: 7,
    likes: 245,
    dislikes: 12,
    comments: 34,
  },
  {
    id: "2",
    title: "Mastering Remote Team Collaboration",
    author: "James Wilson",
    tags: ["Business", "Remote Work"],
    date: "Dec 14, 2024",
    views: 892,
    excerpt: "Best practices and tools for managing remote teams effectively in the modern workplace.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800",
    wordCount: 1520,
    readTime: 6,
    likes: 189,
    dislikes: 8,
    comments: 27,
  },
  {
    id: "3",
    title: "A Journey Through Nordic Design Principles",
    author: "Emma Larsson",
    tags: ["Design", "UI/UX", "Minimalism"],
    date: "Dec 13, 2024",
    views: 2156,
    excerpt: "Understanding the minimalist beauty and functional elegance of Scandinavian design.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
    wordCount: 2340,
    readTime: 9,
    likes: 412,
    dislikes: 15,
    comments: 56,
  },
  {
    id: "4",
    title: "Building Sustainable Habits That Last",
    author: "Michael Rodriguez",
    tags: ["Lifestyle", "Health", "Productivity"],
    date: "Dec 12, 2024",
    views: 1567,
    excerpt: "Science-backed strategies for creating and maintaining positive habits that stick.",
    image: "https://images.unsplash.com/photo-1517976487492-5750f3195933?w=800",
    wordCount: 1920,
    readTime: 8,
    likes: 298,
    dislikes: 11,
    comments: 43,
  },
  {
    id: "5",
    title: "The Art of Storytelling in Content Marketing",
    author: "Lisa Thompson",
    tags: ["Marketing", "Content", "Strategy"],
    date: "Dec 11, 2024",
    views: 1089,
    excerpt: "How to craft compelling narratives that engage your audience and drive results.",
    image: "https://images.unsplash.com/photo-1542435503-956c469947f6?w=800",
    wordCount: 1680,
    readTime: 7,
    likes: 223,
    dislikes: 9,
    comments: 31,
  },
  {
    id: "6",
    title: "Exploring Machine Learning for Beginners",
    author: "David Park",
    tags: ["Technology", "AI", "Machine Learning"],
    date: "Dec 10, 2024",
    views: 3421,
    excerpt: "A comprehensive introduction to machine learning concepts and practical applications.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800",
    wordCount: 2890,
    readTime: 11,
    likes: 567,
    dislikes: 23,
    comments: 89,
  },
  {
    id: "7",
    title: "Minimalist Living: Less is More",
    author: "Anna Schmidt",
    tags: ["Lifestyle", "Minimalism"],
    date: "Dec 9, 2024",
    views: 945,
    excerpt: "Discovering the freedom and clarity that comes with embracing minimalism.",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800",
    wordCount: 1450,
    readTime: 6,
    likes: 187,
    dislikes: 7,
    comments: 24,
  },
  {
    id: "8",
    title: "Advanced React Patterns and Best Practices",
    author: "Tom Anderson",
    tags: ["Technology", "React", "Frontend"],
    date: "Dec 8, 2024",
    views: 2789,
    excerpt: "Deep dive into advanced React patterns that will improve your application architecture.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
    wordCount: 2560,
    readTime: 10,
    likes: 478,
    dislikes: 19,
    comments: 67,
  },
  {
    id: "9",
    title: "The Psychology of Color in Branding",
    author: "Sophie Martinez",
    tags: ["Design", "Branding", "Psychology"],
    date: "Dec 7, 2024",
    views: 1876,
    excerpt: "Understanding how color choices influence consumer behavior and brand perception.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800",
    wordCount: 2120,
    readTime: 8,
    likes: 356,
    dislikes: 14,
    comments: 48,
  },
  {
    id: "10",
    title: "Cybersecurity Best Practices for 2024",
    author: "Kevin Zhang",
    tags: ["Technology", "Security", "Privacy"],
    date: "Dec 6, 2024",
    views: 2345,
    excerpt: "Essential security measures every individual and organization should implement.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800",
    wordCount: 2780,
    readTime: 11,
    likes: 489,
    dislikes: 21,
    comments: 72,
  },
  {
    id: "11",
    title: "Sustainable Fashion: A Growing Movement",
    author: "Isabella Rossi",
    tags: ["Fashion", "Sustainability", "Lifestyle"],
    date: "Dec 5, 2024",
    views: 1432,
    excerpt: "Exploring the rise of eco-friendly fashion and its impact on the industry.",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800",
    wordCount: 1890,
    readTime: 7,
    likes: 267,
    dislikes: 10,
    comments: 39,
  },
  {
    id: "12",
    title: "The Rise of No-Code Development Platforms",
    author: "Marcus Johnson",
    tags: ["Technology", "No-Code", "Development"],
    date: "Dec 4, 2024",
    views: 3156,
    excerpt: "How no-code platforms are democratizing software development and empowering creators.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
    wordCount: 2450,
    readTime: 10,
    likes: 512,
    dislikes: 22,
    comments: 81,
  },
  {
    id: "13",
    title: "Meditation Techniques for Busy Professionals",
    author: "Rachel Kim",
    tags: ["Health", "Mindfulness", "Productivity"],
    date: "Dec 3, 2024",
    views: 1123,
    excerpt: "Quick and effective meditation practices you can incorporate into your workday.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800",
    wordCount: 1560,
    readTime: 6,
    likes: 234,
    dislikes: 8,
    comments: 28,
  },
  {
    id: "14",
    title: "Blockchain Beyond Cryptocurrency",
    author: "Daniel Lee",
    tags: ["Technology", "Blockchain", "Innovation"],
    date: "Dec 2, 2024",
    views: 2678,
    excerpt: "Discovering practical blockchain applications in various industries beyond crypto.",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800",
    wordCount: 2340,
    readTime: 9,
    likes: 445,
    dislikes: 18,
    comments: 63,
  },
  {
    id: "15",
    title: "Plant-Based Nutrition: Complete Guide",
    author: "Olivia Green",
    tags: ["Health", "Nutrition", "Lifestyle"],
    date: "Dec 1, 2024",
    views: 1789,
    excerpt: "Everything you need to know about thriving on a plant-based diet.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    wordCount: 2890,
    readTime: 11,
    likes: 389,
    dislikes: 16,
    comments: 54,
  },
];

export default function Home() {
  const [sortBy, setSortBy] = useState("latest");
  const [layoutType, setLayoutType] = useState<"grid" | "infinite">("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const itemsPerPage = 6;

  // Simulate lazy loading
  useEffect(() => {
    if (layoutType === "infinite") {
      setIsLoading(true);
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [layoutType]);

  const totalPages = Math.ceil(mockPosts.length / itemsPerPage);
  const displayedPosts = layoutType === "grid" 
    ? mockPosts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
    : mockPosts;

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 container px-4 py-12 space-y-16 max-w-7xl">
        {/* Recent Posts - Bento Grid */}
        <section className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center md:text-left"
          >
            <h2 className="text-4xl font-bold mb-2">Recent Posts</h2>
            <p className="text-muted-foreground text-lg">
              Discover the latest stories from our community
            </p>
          </motion.div>

          <BentoGrid posts={mockPosts} />
        </section>

        {/* All Blogs Section */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <h2 className="text-3xl font-bold">All Blogs</h2>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1 sm:w-72">
                <Search className="absolute left-4 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search blogs..."
                  className="pl-11 h-11 bg-card border border-border/50 shadow-sm focus-visible:ring-primary"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  variant={layoutType === "grid" ? "default" : "outline"}
                  size="icon"
                  className="h-11 w-11"
                  onClick={() => setLayoutType("grid")}
                >
                  <Grid3x3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={layoutType === "infinite" ? "default" : "outline"}
                  size="icon"
                  className="h-11 w-11"
                  onClick={() => setLayoutType("infinite")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-44 h-11 bg-card border border-border/50 shadow-sm">
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  <SelectItem value="latest">Latest</SelectItem>
                  <SelectItem value="views">Most Viewed</SelectItem>
                  <SelectItem value="alphabetical">Alphabetical</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {isLoading ? (
              <>
                {[...Array(6)].map((_, i) => (
                  <BlogCardSkeleton key={i} />
                ))}
              </>
            ) : (
              displayedPosts.map((post) => (
                <BlogCard key={post.id} {...post} />
              ))
            )}
          </motion.div>

          {/* Pagination */}
          {layoutType === "grid" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex justify-center"
            >
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious 
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                    />
                  </PaginationItem>
                  {[...Array(totalPages)].map((_, idx) => (
                    <PaginationItem key={idx}>
                      <PaginationLink
                        onClick={() => setCurrentPage(idx + 1)}
                        isActive={currentPage === idx + 1}
                        className="cursor-pointer"
                      >
                        {idx + 1}
                      </PaginationLink>
                    </PaginationItem>
                  ))}
                  <PaginationItem>
                    <PaginationNext 
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                      className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </motion.div>
          )}

          {/* Infinite Scroll Info */}
          {layoutType === "infinite" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8"
            >
              <p className="text-muted-foreground text-sm">
                Showing all {mockPosts.length} blogs • Scroll to load more
              </p>
            </motion.div>
          )}
        </section>
      </main>

      {/* Floating Action Button */}
      <Link href="/editor">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5 }}
          className="fixed bottom-8 right-8 z-40"
        >
          <Button
            size="lg"
            className="rounded-full h-14 w-14 shadow-xl bg-primary hover:bg-primary/90 text-primary-foreground transition-all"
          >
            <PenSquare className="h-6 w-6" />
          </Button>
        </motion.div>
      </Link>

      <Footer />
    </div>
  );
}
