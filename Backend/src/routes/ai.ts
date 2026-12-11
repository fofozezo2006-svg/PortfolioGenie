import { Router } from "express";
import "dotenv/config";

const aiRouter = Router();

const GH = "https://api.github.com";
const GROQ_MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-120b";

const ghHeaders: Record<string, string> = {
  Accept: "application/vnd.github+json",
  "User-Agent": "portfolio-builder",
  ...(process.env.GITHUB_TOKEN && {
    Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
  }),
};

interface GitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  homepage: string | null;
  html_url: string;
  fork: boolean;
  archived: boolean;
}

interface AiProject {
  repo?: string;
  title?: string;
  description?: string;
}

async function getReadme(owner: string, repo: string): Promise<string> {
  try {
    const r = await fetch(`${GH}/repos/${owner}/${repo}/readme`, {
      headers: { ...ghHeaders, Accept: "application/vnd.github.raw+json" },
    });
    if (!r.ok) return "";
    return (await r.text()).slice(0, 1500);
  } catch {
    return "";
  }
}

aiRouter.post("/api/v1/ai/github-projects", async (req, res) => {
  const username = String(req.body?.username ?? "").trim();

  // GitHub username rules; also keeps junk out of the URL
  if (!/^[a-z\d](?:[a-z\d-]{0,38})$/i.test(username)) {
    return res.status(400).json({ message: "Invalid GitHub username." });
  }

  if (!process.env.GROQ_API_KEY) {
    console.error("GROQ_API_KEY is not set");
    return res.status(500).json({ message: "AI service is not configured." });
  }

  try {
    const r = await fetch(
      `${GH}/users/${username}/repos?sort=updated&per_page=30&type=owner`,
      { headers: ghHeaders }
    );
    if (r.status === 404)
      return res.status(404).json({ message: "GitHub user not found." });
    if (!r.ok)
      return res
        .status(502)
        .json({ message: "GitHub request failed (rate limit?)." });

    const repos = ((await r.json()) as GitHubRepo[])
      .filter((x) => !x.fork && !x.archived)
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 6);

    if (!repos.length)
      return res
        .status(404)
        .json({ message: "No public original repos found." });

    const input = await Promise.all(
      repos.map(async (x) => ({
        repo: x.name,
        description: x.description,
        language: x.language,
        topics: x.topics,
        stars: x.stargazers_count,
        homepage: x.homepage,
        readme: await getReadme(username, x.name),
      }))
    );

    const ai = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        temperature: 0.4,
        reasoning_effort: "low", // gpt-oss is a reasoning model; keeps it fast
        max_completion_tokens: 3000, // room for reasoning + the JSON output
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              "You write portfolio project cards for a developer. Use ONLY the facts provided; never invent features, metrics or technologies. " +
              'Return JSON: {"projects":[{"repo":"<exact repo name>","title":"<human-friendly title, max 6 words>","description":"<2-3 sentences: what it does, the tech used, what makes it notable>"}]}. ' +
              "Return one entry per repo, in the same order.",
          },
          { role: "user", content: JSON.stringify(input) },
        ],
      }),
    });

    if (!ai.ok) {
      console.error(await ai.text());
      return res
        .status(502)
        .json({ message: "AI service failed. Try again shortly." });
    }

    const aiJson = (await ai.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = aiJson.choices?.[0]?.message?.content ?? "{}";

    let parsed: { projects?: AiProject[] };
    try {
      parsed = JSON.parse(content);
    } catch {
      console.error("AI returned invalid JSON:", content);
      return res
        .status(502)
        .json({ message: "AI returned an invalid response. Try again." });
    }

    const projects = (parsed.projects ?? [])
      .map((p) => {
        const src = repos.find((x) => x.name === p.repo);
        if (!src || !p.title || !p.description) return null;
        return {
          title: String(p.title).slice(0, 80),
          description: String(p.description).slice(0, 600),
          repoUrl: src.html_url,
          liveUrl: src.homepage || undefined,
        };
      })
      .filter((p): p is NonNullable<typeof p> => p !== null);

    res.json({ projects });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Could not generate projects." });
  }
});

export default aiRouter;