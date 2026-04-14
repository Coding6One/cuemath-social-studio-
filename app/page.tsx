"use client";

import { useState } from "react";

export default function Home() {
  const [idea, setIdea] = useState("");
  const [slides, setSlides] = useState<string[]>([]);
  const [format, setFormat] = useState("Instagram Carousel");

  const generateSlides = () => {
    if (!idea.trim()) return;

    setSlides([
      `${idea} - Why is this a common learning problem?`,
      `Many students forget concepts because revision is missing.`,
      `The forgetting curve shows memory fades over time.`,
      `Regular practice and spaced repetition improve retention.`,
      `Smart revision techniques can help students master concepts.`,
    ]);
  };

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-8">
          Cuemath Social Studio
        </h1>

        <div className="bg-white p-6 rounded-3xl shadow-md">
          <textarea
            placeholder="Enter your social media idea..."
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            className="w-full border p-4 rounded-xl mb-4"
            rows={4}
          />

          <select
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="border rounded-xl p-3 mb-4 w-full"
          >
            <option>Instagram Carousel</option>
            <option>Instagram Story</option>
            <option>Post 1:1</option>
          </select>

          <button
            onClick={generateSlides}
            className="bg-black text-white px-6 py-3 rounded-xl"
          >
            Generate Carousel
          </button>
        </div>

        {slides.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            {slides.map((slide, index) => (
              <div
                key={index}
                className="rounded-3xl shadow-xl h-64 p-8 flex flex-col justify-between bg-white hover:scale-105 transition duration-300"
              >
                <div className="text-sm font-medium text-gray-500">
                  Slide {index + 1}
                </div>

                <div className="text-2xl font-bold text-center">
                  {slide}
                </div>

                <div className="text-right text-sm text-gray-400">
                  {format}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}