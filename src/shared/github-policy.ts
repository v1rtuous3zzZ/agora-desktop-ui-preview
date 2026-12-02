export function isGitHubUrl(value: string): boolean {
  const u = URL.parse(value)
  if (!u) return false
  const host = u.hostname.toLowerCase().replace(/\.$/, '')
  return ['github.com', 'githubusercontent.com', 'githubassets.com', 'githubcopilot.com', 'ghcr.io', 'github.io'].some(d => host === d || host.endsWith('.' + d))
}
