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

    return new Response("Not found", { status: 404 });
  }
};
