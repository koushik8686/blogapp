"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Users, Edit3, Zap, Search, PenSquare, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Landing() {
  const features = [
    {
      icon: Users,
      title: "Collaborative Writing",
      description:
        "Write together in real-time with friends. See changes as they happen and create amazing content collaboratively.",
    },
    {
      icon: Edit3,
      title: "Friend Connections",
      description:
        "Follow your favorite writers, connect with like-minded creators, and build your creative community.",
    },
    {
      icon: Zap,
      title: "Real-time Updates",
      description:
        "Stay in sync with live content updates. Never miss a beat with instant notifications and seamless collaboration.",
    },
    {
      icon: Search,
      title: "Smart Search & Sort",
      description:
        "Find exactly what you're looking for with powerful search and intelligent sorting algorithms.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-500">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Navigation */}
        <nav className="container mx-auto px-4 py-6 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <PenSquare className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold bg-primary bg-clip-text text-primary">
              BlogVerse
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <ThemeToggle />
            <Link href="/home">
              <Button variant="ghost">Sign In</Button>
            </Link>
          </motion.div>
        </nav>

        {/* Hero Content */}
        <div className="container mx-auto px-4 py-20 md:py-32">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Welcome to{" "}
                <span className="bg-primary bg-clip-text text-primary">
                  BlogVerse
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
                Where Ideas Connect
              </p>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              Write, collaborate, and share your stories with friends and the
              world. Create amazing content together in real-time.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/home">
                <Button
                  size="lg"
                  className=" text-white border border-primary  hover:bg-primary/10 text-lg px-8 h-12"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/home">
                <Button
                  size="lg"
                  variant="outline"
                  className="border border-primary text-primary hover:bg-primary/10 text-lg px-8 h-12"
                >
                  Explore Blogs
                </Button>
              </Link>
            </motion.div>

            <motion.div variants={itemVariants} className="pt-12 relative">
              <div className="absolute inset-0 bg-hero blur-3xl opacity-30" />
              <div className="relative bg-card border border-border rounded-2xl p-8 shadow-xl">
                <div className="aspect-video bg-muted/50 rounded-lg flex items-center justify-center">
                  <PenSquare className="h-24 w-24 text-primary/20" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Everything You Need to{" "}
              <span className="bg-primary bg-clip-text text-primary">
                Create & Collaborate
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed to help you write better and connect
              with your creative community.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-card border border-border">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-primary p-12 md:p-20 text-center"
          >
            <div className="relative z-10 space-y-6">
              <h2 className="text-3xl md:text-5xl font-bold text-white ">
                Ready to Start Writing?
              </h2>
              <p className="text-xl text-primary/90 max-w-2xl mx-auto">
                Join thousands of writers creating amazing content together on
                BlogVerse.
              </p>
              <Link href="/home">
                <Button
                  size="lg"
                  variant="secondary"
                  className="text-lg px-8 h-12 bg-white text-primary hover:bg-white/90"
                >
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
