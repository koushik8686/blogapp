'use client';

import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  User,
  Edit,
  Trash2,
  Search,
  Eye,
  FileText,
  Users,
  TrendingUp,
  Calendar,
} from "lucide-react";

const mockUserBlogs = [
  {
    id: "1",
    title: "Getting Started with TypeScript",
    category: "Technology",
    status: "Published",
    views: 1234,
    date: "Dec 15, 2024",
  },
  {
    id: "2",
    title: "Design Systems Best Practices",
    category: "Design",
    status: "Draft",
    views: 0,
    date: "Dec 14, 2024",
  },
  {
    id: "3",
    title: "Building Scalable React Applications",
    category: "Technology",
    status: "Published",
    views: 2156,
    date: "Dec 10, 2024",
  },
  {
    id: "4",
    title: "The Future of Web Development",
    category: "Technology",
    status: "Published",
    views: 892,
    date: "Dec 8, 2024",
  },
];

export default function Profile() {
  const totalViews = mockUserBlogs.reduce((sum, blog) => sum + blog.views, 0);
  const avgViews = Math.round(totalViews / mockUserBlogs.length);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 mx-auto  px-4 py-12 space-y-12 max-w-6xl">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-hero rounded-2xl p-8 md:p-10 border shadow-md"
        >
          <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-primary text-white text-3xl font-bold shadow-lg">
              SC
            </div>

            <div className="flex-1 text-center md:text-left space-y-2">
              <div className="flex items-center justify-center md:justify-start gap-3">
                <h1 className="text-3xl md:text-4xl font-bold">Sarah Chen</h1>
                <Badge className="bg-gradient-primary shadow-sm">Pro</Badge>
              </div>
              <p className="text-muted-foreground max-w-2xl">
                Technology writer and developer advocate. Passionate about web
                development, design systems, and sharing knowledge with the
                community.
              </p>
            </div>

            <Button variant="outline" className="gap-2 shadow-sm">
              <Edit className="h-4 w-4" />
              Edit Profile
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <Card className="bg-card/60 backdrop-blur border-border/50 shadow-sm">
              <CardContent className="p-5 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mx-auto mb-2">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <p className="text-2xl font-bold">{mockUserBlogs.length}</p>
                <p className="text-xs text-muted-foreground">Total Blogs</p>
              </CardContent>
            </Card>

            <Card className="bg-card/60 backdrop-blur border-border/50 shadow-sm">
              <CardContent className="p-5 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mx-auto mb-2">
                  <Eye className="h-5 w-5 text-primary" />
                </div>
                <p className="text-2xl font-bold">{totalViews}</p>
                <p className="text-xs text-muted-foreground">Total Views</p>
              </CardContent>
            </Card>

            <Card className="bg-card/60 backdrop-blur border-border/50 shadow-sm">
              <CardContent className="p-5 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mx-auto mb-2">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <p className="text-2xl font-bold">156</p>
                <p className="text-xs text-muted-foreground">Friends</p>
              </CardContent>
            </Card>

            <Card className="bg-card/60 backdrop-blur border-border/50 shadow-sm">
              <CardContent className="p-5 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mx-auto mb-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                </div>
                <p className="text-2xl font-bold">{avgViews}</p>
                <p className="text-xs text-muted-foreground">Avg Views</p>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* Blog Management */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold">My Blogs</h2>
              <p className="text-muted-foreground text-sm mt-1">
                Manage and track your blog posts
              </p>
            </div>

            <div className="flex gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search my blogs..."
                  className="pl-9 h-11 bg-card shadow-sm"
                />
              </div>
              <Button className="bg-primary hover:opacity-90 shadow-sm whitespace-nowrap">
                New Blog
              </Button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {mockUserBlogs.map((blog, index) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <Card className="hover:shadow-xl transition-all duration-300 border-border/50 shadow-md">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <Badge
                        variant={
                          blog.status === "Published" ? "default" : "secondary"
                        }
                        className={
                          blog.status === "Published"
                            ? "bg-primary/10 text-primary border-primary/20"
                            : ""
                        }
                      >
                        {blog.status}
                      </Badge>
                      <Badge variant="outline" className="border-border/50">{blog.category}</Badge>
                    </div>

                    <h3 className="text-xl font-bold mb-3 line-clamp-2 leading-tight">
                      {blog.title}
                    </h3>

                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-6">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{blog.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="h-3.5 w-3.5" />
                        <span>{blog.views}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 gap-2 shadow-sm"
                      >
                        <Edit className="h-3.5 w-3.5" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
