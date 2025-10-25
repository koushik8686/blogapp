'use client';

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Save,
  Send,
  Eye,
  Users,
  Plus,
  MessageSquare,
  Check,
  X,
  Upload,
  Image as ImageIcon,
} from "lucide-react";
import { toast } from "sonner";

const collaborators = [
  { id: "1", name: "Emma Larsson", initials: "EL", active: true },
  { id: "2", name: "James Wilson", initials: "JW", active: false },
];

export default function Editor() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [contentImages, setContentImages] = useState<string[]>([]);
  const thumbnailInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  const handleThumbnailUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setThumbnail(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setContentImages([...contentImages, reader.result as string]);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeContentImage = (index: number) => {
    setContentImages(contentImages.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    setLastSaved(new Date());
    toast.success("Draft saved successfully");
  };

  const handlePublish = () => {
    toast.success("Blog published successfully!");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      <main className="flex-1 container px-4 py-6">
        <div className="max-w-5xl mx-auto space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b"
          >
            <div className="space-y-2">
              <h1 className="text-3xl font-bold">Create New Blog</h1>
              {lastSaved && (
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-green-500" />
                  Auto-saved {lastSaved.toLocaleTimeString()}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button
                className="bg-gradient-primary hover:opacity-90"
                onClick={handlePublish}
              >
                <Send className="h-4 w-4 mr-2" />
                Publish
              </Button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2 space-y-6"
            >
              <Card className="border-2 focus-within:border-primary transition-colors">
                <CardContent className="p-6 space-y-6">
                  <Input
                    placeholder="Blog Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="text-3xl font-bold border-none px-0 focus-visible:ring-0 placeholder:text-muted-foreground/50"
                  />

                  <div>
                    <input
                      ref={thumbnailInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleThumbnailUpload}
                      className="hidden"
                    />
                    {thumbnail ? (
                      <div className="relative rounded-lg overflow-hidden border">
                        <img src={thumbnail} alt="Thumbnail" className="w-full h-48 object-cover" />
                        <Button
                          size="icon"
                          variant="destructive"
                          className="absolute top-2 right-2"
                          onClick={() => setThumbnail("")}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <Button
                        variant="outline"
                        className="w-full h-32 border-dashed border-2"
                        onClick={() => thumbnailInputRef.current?.click()}
                      >
                        <Upload className="h-6 w-6 mr-2" />
                        Upload Thumbnail
                      </Button>
                    )}
                  </div>

                  <div className="flex gap-3">
                    <Select value={category} onValueChange={setCategory}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover">
                        <SelectItem value="technology">Technology</SelectItem>
                        <SelectItem value="design">Design</SelectItem>
                        <SelectItem value="business">Business</SelectItem>
                        <SelectItem value="lifestyle">Lifestyle</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="sm" onClick={() => imageInputRef.current?.click()}>
                      <ImageIcon className="h-4 w-4 mr-2" />
                      Add Image
                    </Button>
                    <input ref={imageInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </div>

                  {contentImages.length > 0 && (
                    <div className="grid grid-cols-4 gap-2">
                      {contentImages.map((img, idx) => (
                        <div key={idx} className="relative">
                          <img src={img} alt="" className="w-full h-20 object-cover rounded" />
                          <Button size="icon" variant="destructive" className="absolute top-1 right-1 h-6 w-6" onClick={() => removeContentImage(idx)}>
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}

                  <Textarea
                    placeholder="Start writing your story..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="min-h-[500px] border-none px-0 focus-visible:ring-0 resize-none"
                  />
                </CardContent>
              </Card>
            </motion.div>

            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <Card>
                <CardContent className="p-4">
                  <Button variant="outline" className="w-full gap-2">
                    <Eye className="h-4 w-4" />
                    Preview
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Collaborators
                    </h3>
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="space-y-2">
                    {collaborators.map((collab) => (
                      <div key={collab.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50">
                        <div className="flex items-center gap-2">
                          <div className="relative">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                              {collab.initials}
                            </div>
                            {collab.active && (
                              <div className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-card" />
                            )}
                          </div>
                          <span className="text-sm font-medium">{collab.name}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 space-y-4">
                  <h3 className="font-semibold flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" />
                    Comments
                  </h3>
                  <Textarea placeholder="Add a comment..." className="min-h-[80px] text-sm" />
                  <Button size="sm" className="w-full">Add Comment</Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-hero border">
                <CardContent className="p-4 space-y-3">
                  <h3 className="font-semibold text-sm">Document Stats</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Words</span>
                      <span className="font-medium">{content.split(/\s+/).filter(Boolean).length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Characters</span>
                      <span className="font-medium">{content.length}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}

