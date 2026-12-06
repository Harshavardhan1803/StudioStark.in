export const heroRoles = ["Video Editor", "Graphic Designer", "Content Creator", "UI/UX Designer"] as const;

/** Random next role, never the same one twice in a row. */
export function nextRoleIndex(current: number, total: number, rand = Math.random) {
  if (total < 2) return 0;
  const n = Math.floor(rand() * (total - 1));
  return n >= current ? n + 1 : n;
}
