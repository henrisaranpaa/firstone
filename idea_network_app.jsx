import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Heart, MessageCircle } from "lucide-react";

export default function IdeaFeed() {
  const [ideas, setIdeas] = useState([
    {
      id: 1,
      author: "Alice",
      content: "A platform where students swap study tips in real-time.",
      likes: 12,
      comments: 3,
      tags: ["Education", "Community"],
    },
    {
      id: 2,
      author: "Bob",
      content: "AI tool that drafts meal plans from your fridge contents.",
      likes: 24,
      comments: 6,
      tags: ["AI", "Food"],
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [newIdea, setNewIdea] = useState("");

  const addIdea = () => {
    if (!newIdea.trim()) return;
    setIdeas([
      ...ideas,
      {
        id: ideas.length + 1,
        author: "You",
        content: newIdea,
        likes: 0,
        comments: 0,
        tags: [],
      },
    ]);
    setNewIdea("");
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">💡 Idea Network</h1>
        <Button onClick={() => setShowModal(true)}>
          <Plus className="w-4 h-4 mr-2" /> Share Idea
        </Button>
      </header>

      <div className="space-y-4">
        {ideas.map((idea) => (
          <motion.div
            key={idea.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="shadow-md">
              <CardContent className="p-4">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">{idea.author}</span>
                  <div className="flex gap-2 text-gray-500 text-sm">
                    {idea.tags.map((tag, i) => (
                      <span key={i} className="bg-gray-100 px-2 py-1 rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-gray-800">{idea.content}</p>

                <div className="flex gap-4 mt-4 text-gray-600">
                  <button className="flex items-center gap-1 hover:text-red-500">
                    <Heart className="w-4 h-4" /> {idea.likes}
                  </button>
                  <button className="flex items-center gap-1 hover:text-blue-500">
                    <MessageCircle className="w-4 h-4" /> {idea.comments}
                  </button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-6 rounded-2xl shadow-xl w-96"
          >
            <h2 className="text-lg font-semibold mb-4">Share a new idea</h2>
            <textarea
              value={newIdea}
              onChange={(e) => setNewIdea(e.target.value)}
              placeholder="Type your idea..."
              className="w-full border rounded-lg p-2 h-28 focus:outline-none"
            />
            <div className="flex justify-end gap-2 mt-4">
              <Button variant="outline" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button onClick={addIdea}>Post</Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
