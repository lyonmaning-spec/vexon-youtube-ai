
import { createScript } from "./ai.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return new Response("VEXON GAMING AI is running!");
    }

    if (url.pathname === "/create-script") {
      try {
        const script = await createScript(env);
        return Response.json({ success: true, script });
      } catch (error) {
        return Response.json(
          { error: error.message },
          { status: 500 }
        );
      }
    }

    if (url.pathname === "/create-video") {
      try {
        if (!env.AGNES_API_KEY) {
          throw new Error("AGNES_API_KEY is missing");
        }

        const response = await fetch(
          "https://apihub.agnes-ai.com/v1/videos",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${env.AGNES_API_KEY}`
            },
            body: JSON.stringify({
              model: "agnes-video-2.5-flash",
              prompt: "Funny Plants vs Zombies rooftop battle. A Peashooter fires peas at dancing zombies while a cheerful Sunflower reacts. Colorful cartoon game style, funny movements, dynamic camera, vertical YouTube Shorts video.",
              mode: "text",
              seconds: "8",
              size: "720P",
              aspect_ratio: "9:16",
              n: 1
            })
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.error?.message || JSON.stringify(data)
          );
        }

        return Response.json({
          success: true,
          video: data
        });

      } catch (error) {
        return Response.json(
          { error: error.message },
          { status: 500 }
        );
      }
    }

    if (url.pathname === "/video-status") {
      try {
        const videoId = url.searchParams.get("id");

        if (!videoId) {
          throw new Error("Video ID is missing");
        }

        const response = await fetch(
          `https://apihub.agnes-ai.com/agnesapi?video_id=${encodeURIComponent(videoId)}&model_name=agnes-video-2.5-flash`,
          {
            headers: {
              "Authorization": `Bearer ${env.AGNES_API_KEY}`
            }
          }
        );

        const data = await response.json();

        return Response.json(data, {
          status: response.status
        });

      } catch (error) {
        return Response.json(
          { error: error.message },
          { status: 500 }
        );
      }
    }

    return new Response("Not found", { status: 404 });
  }
};
