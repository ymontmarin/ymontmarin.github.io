// Software shown as GitHub cards, most-starred first.
// Stars, forks, language and description are read from GitHub at build time;
// the values below are only used if GitHub cannot be reached.
// `selected: true` puts the card on the home page; /software/ always lists everything.
export const software = [
  { repo: 'pink-kinematics/pink', name: 'Pink', selected: true, fallback: { description: 'Python inverse kinematics using Pinocchio and QP solvers', language: 'Python', stars: 888, forks: 75 } },
  { repo: 'stack-of-tasks/pinocchio', name: 'Pinocchio', selected: true, fallback: { description: 'A fast and flexible implementation of Rigid Body Dynamics algorithms and their analytical derivatives', language: 'C++', stars: 3908, forks: 602 } },
  { repo: 'Simple-Robotics/Simple', name: 'Simple', selected: true, fallback: { description: 'The Simple Simulator: Simulation Made Simple', language: 'C++', stars: 249, forks: 14 } },
];

export const condaForgePackages = 35;

export type Info = { description: string; language: string; stars: number; forks: number };

export async function repoInfo(repo: string, fallback: Info): Promise<Info> {
  try {
    const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const r = await fetch(`https://api.github.com/repos/${repo}`, { headers, signal: AbortSignal.timeout(5000) });
    if (!r.ok) throw new Error(String(r.status));
    const d = await r.json();
    return { description: d.description ?? fallback.description, language: d.language ?? fallback.language, stars: d.stargazers_count, forks: d.forks_count };
  } catch {
    return fallback;
  }
}

export const languageColor: Record<string, string> = { 'C++': '#f34b7d', Python: '#3572a5', C: '#555555', Rust: '#dea584', Julia: '#a270ba' };
