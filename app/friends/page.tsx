'use client';

import { useState } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, UserPlus, UserMinus, FileText } from "lucide-react";

const mockFriends = [
  {
    id: "1",
    name: "Emma Larsson",
    username: "@emmalarsson",
    bio: "Scandinavian design enthusiast and minimalist lifestyle blogger.",
    blogs: 23,
    category: "Design",
    online: true,
    isFriend: true,
  },
  {
    id: "2",
    name: "James Wilson",
    username: "@jameswilson",
    bio: "Business strategist helping remote teams thrive.",
    blogs: 45,
    category: "Business",
    online: false,
    isFriend: true,
  },
  {
    id: "3",
    name: "David Park",
    username: "@davidpark",
    bio: "ML engineer making AI accessible to everyone.",
    blogs: 67,
    category: "Technology",
    online: true,
    isFriend: true,
  },
  {
    id: "4",
    name: "Lisa Thompson",
    username: "@lisathompson",
    bio: "Content marketing strategist and storyteller.",
    blogs: 34,
    category: "Marketing",
    online: true,
    isFriend: true,
  },
  {
    id: "5",
    name: "Michael Rodriguez",
    username: "@michaelr",
    bio: "Habit coach helping people build sustainable routines.",
    blogs: 29,
    category: "Lifestyle",
    online: false,
    isFriend: false,
  },
  {
    id: "6",
    name: "Anna Schmidt",
    username: "@annaschmidt",
    bio: "Minimalist living advocate and decluttering expert.",
    blogs: 18,
    category: "Lifestyle",
    online: true,
    isFriend: false,
  },
];

export default function Friends() {
  const [sortBy, setSortBy] = useState("alphabetical");
  const [friends, setFriends] = useState(mockFriends);

  const toggleFriend = (id: string) => {
    setFriends(
      friends.map((friend) =>
        friend.id === id ? { ...friend, isFriend: !friend.isFriend } : friend
      )
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <h1 className="text-4xl font-bold">Friends & Connections</h1>
          <p className="text-muted-foreground text-lg">
            Connect with fellow writers and build your creative community
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col md:flex-row gap-4"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search friends..."
              className="pl-9 bg-muted/50 border-none focus-visible:ring-primary"
            />
          </div>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full md:w-48 bg-muted/50 border-none">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover">
              <SelectItem value="alphabetical">Alphabetical</SelectItem>
              <SelectItem value="blogs">Most Blogs</SelectItem>
              <SelectItem value="recent">Recently Active</SelectItem>
            </SelectContent>
          </Select>
        </motion.div>

        {/* Friends Grid */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Your Friends</h2>
            <Badge variant="secondary" className="text-sm">
              {friends.filter((f) => f.isFriend).length} friends
            </Badge>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {friends
              .filter((f) => f.isFriend)
              .map((friend, index) => (
                <motion.div
                  key={friend.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                >
                  <Card className="h-full hover:shadow-xl transition-shadow">
                    <CardContent className="p-6 space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-lg">
                              {friend.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </div>
                            {friend.online && (
                              <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-green-500 border-2 border-card" />
                            )}
                          </div>
                        </div>
                        <Badge className="bg-primary/10 text-primary">
                          {friend.category}
                        </Badge>
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-bold text-lg">{friend.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {friend.username}
                        </p>
                      </div>

                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {friend.bio}
                      </p>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <FileText className="h-4 w-4" />
                        <span>{friend.blogs} blogs</span>
                      </div>

                      <Button
                        variant="outline"
                        className="w-full gap-2 hover:bg-destructive/10 hover:text-destructive hover:border-destructive"
                        onClick={() => toggleFriend(friend.id)}
                      >
                        <UserMinus className="h-4 w-4" />
                        Remove Friend
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
          </motion.div>
        </section>

        {/* Suggested Friends */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Suggested Connections</h2>
              <p className="text-muted-foreground mt-1">
                Based on your interests and activity
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {friends
              .filter((f) => !f.isFriend)
              .map((friend, index) => (
                <motion.div
                  key={friend.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                >
                  <Card className="h-full hover:shadow-xl transition-shadow">
                    <CardContent className="p-6 space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-lg">
                              {friend.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </div>
                            {friend.online && (
                              <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-green-500 border-2 border-card" />
                            )}
                          </div>
                        </div>
                        <Badge className="bg-primary/10 text-primary">
                          {friend.category}
                        </Badge>
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-bold text-lg">{friend.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {friend.username}
                        </p>
                      </div>

                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {friend.bio}
                      </p>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <FileText className="h-4 w-4" />
                        <span>{friend.blogs} blogs</span>
                      </div>

                      <Button
                        className="w-full gap-2 bg-gradient-primary hover:opacity-90"
                        onClick={() => toggleFriend(friend.id)}
                      >
                        <UserPlus className="h-4 w-4" />
                        Add Friend
                      </Button>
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
