"use client";

import axios from "axios";
import { useState } from "react";
import { errorToast, successToast } from "../Helper/Toast";
import { Loader } from "lucide-react";

export default function Hero() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState("");

  const handleImageGeneration = async () => {
    setImage("");
    setLoading(true);
    const options = {
      method: "POST",
      url: "https://ai-text-to-image-generator-flux-free-api.p.rapidapi.com/aaaaaaaaaaaaaaaaaiimagegenerator/quick.php",
      headers: {
        "x-rapidapi-key": "c9d93fd2edmsh99694118afbec8ep1e40b2jsnfaa8ec74e8b9",
        "x-rapidapi-host":
          "ai-text-to-image-generator-flux-free-api.p.rapidapi.com",
        "Content-Type": "application/json",
      },
      data: {
        prompt: prompt,
        style_id: 4,
        size: "1-1",
      },
    };

    try {
      const response = await axios.request(options);
      setImage(response?.data?.final_result[0]?.origin);
      console.log(response?.data);
      successToast("Image Generated Successfully 🎉");
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        errorToast(
          `Error: ${error.response.status} - ${error.response.data.message || "Unknown error"}`,
        );
      } else {
        errorToast("Failed to generate image. Please try again. 😞");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!image) return;
    const link = document.createElement("a");
    link.href = image;
    link.download = "generated-image.jpg";
    document.body.appendChild(link);
    link.click();
    // document.body.removeChild(link);
  };

  return (
    <section className="text-slate-100 py-20 px-6 sm:py-28">
      <div className="mx-auto max-w-6xl text-center">
        <h1 className="font-extrabold tracking-tight leading-tight sm:leading-[1.02] md:leading-[1.02] text-4xl sm:text-6xl md:text-7xl">
          <span className="block lg:w-[90%] xl:w-full">
            Create wonderful Images with
          </span>
          <span className="md:mt-8 block bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-cyan-400 to-emerald-400">
            Artificial Intelligence
          </span>
        </h1>

        {/* <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
          Get started with our AI-powered image generator tools
        </p> */}

        <div className="mt-10">
          <form
            onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
              e.preventDefault();
              handleImageGeneration();
            }}
          >
            <div className="relative">
              <input
                aria-label="Prompt"
                placeholder="Enter your prompt here..."
                className="w-full rounded-lg py-4 pl-2 sm:pl-6 pr-28 text-slate-800 text-base sm:text-lg shadow-md bg-white"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />

              <button
                type="button"
                className="cursor-pointer absolute top-1/2 right-2 sm:right-3.5 -translate-y-1/2 rounded-md bg-black/70 text-white px-8 py-2 text-sm sm:text-base font-medium shadow"
              >
                Generate
              </button>
            </div>
          </form>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <span className="text-md font-bold text-slate-300 mr-2 self-center">
              Popular Tag :
            </span>
            {[
              "Creative",
              "Hyperreality",
              "Steampunk",
              "Animation",
              "Business",
            ].map((tag) => (
              <button
                key={tag}
                className="rounded-md bg-slate-700/70 px-3 py-1.5 text-sm text-slate-100 hover:bg-slate-700/80"
              >
                {tag}
              </button>
            ))}
          </div>
          {loading && (
            <div className="mt-10 flex flex-col items-center gap-4">
              <Loader className="animate-spin" />
            </div>
          )}
          {image && (
            <div className="mt-10 flex flex-col items-center gap-4">
              <img
                src={image}
                alt="Generated Image"
                className="max-w-full md:h-[500px] rounded-lg shadow-lg"
                // loading="lazy"
              />
              <button
                className="my-4 px-4 py-2 rounded-sm text-black font-bold cursor-pointer bg-gradient-to-r from-amber-300 via-cyan-400 to-emerald-400"
                onClick={handleDownload}
              >
                Download
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
