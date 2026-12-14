export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const [userRes, reposRes, contribRes] = await Promise.all([
      fetch("https://api.github.com/users/Saad2607", {
        headers: { "User-Agent": "saad-portfolio-app" }
      }),
      fetch("https://api.github.com/users/Saad2607/repos?per_page=100&sort=updated", {
        headers: { "User-Agent": "saad-portfolio-app" }
      }),
      fetch("https://github.com/users/Saad2607/contributions", {
        headers: { "User-Agent": "saad-portfolio-app" }
      })
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return res.status(502).json({ error: "Failed to query GitHub API" });
    }

    const user = await userRes.json();
    const allRepos = await reposRes.json();
    const contribHtml = contribRes.ok ? await contribRes.text() : "";

    const countMatch = contribHtml.match(/(\d[\d,]*)\s+contributions?\s+in\s+the\s+last\s+year/i);
    const totalContributions = countMatch ? Number(countMatch[1].replace(/,/g, "")) : 0;

    const contributions = [...contribHtml.matchAll(/data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="(\d)"/g)]
      .map((m) => ({ date: m[1], level: Number(m[2]) }))
      .sort((a, b) => a.date.localeCompare(b.date));

    const selectedRepos = Array.isArray(allRepos)
      ? allRepos
          .filter((r) => !r.private && r.name !== "CBSE-Exam" && r.name !== "Saad2607" && r.name !== "portfolio")
          .slice(0, 6)
          .map((r) => ({
            name: r.name,
            description: r.description || "Public GitHub repository by Saad2607.",
            language: r.language || "JavaScript",
            stars: r.stargazers_count || 0,
            url: r.html_url,
            homepage: r.homepage || null
          }))
      : [];

    return res.status(200).json({
      username: user.login,
      name: user.name,
      bio: user.bio,
      profileUrl: user.html_url,
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      totalContributions,
      contributions,
      selectedRepos
    });
  } catch (error) {
    console.error("GitHub API proxy error:", error);
    return res.status(500).json({ error: "Unable to fetch GitHub activity" });
  }
}
