// Thin wrapper around the Next.js API. All paths are relative — Vite's dev
// proxy (and the production deploy) handles the routing.

async function json(res) {
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}

export async function listUsers() {
  return json(await fetch('/api/users')).then((d) => d.users);
}

export async function getUser(id) {
  return json(await fetch(`/api/users/${id}`)).then((d) => d.user);
}

export async function getFeed(userId) {
  return json(await fetch(`/api/feed?userId=${userId}`)).then((d) => d.feed);
}

export async function getOpportunity(id) {
  return json(await fetch(`/api/opportunities/${id}`)).then((d) => d.opportunity);
}

export async function listOpportunities() {
  return json(await fetch('/api/opportunities')).then((d) => d.opportunities);
}

export async function getSaved(userId) {
  return json(await fetch(`/api/saves?userId=${userId}`)).then((d) => d.saves);
}

export async function sendCoachMessage(userId, history, message) {
  return json(
    await fetch('/api/coach', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, history, message }),
    })
  ).then((d) => d.reply);
}

export async function toggleSave(userId, opportunityId, save) {
  return json(
    await fetch('/api/saves', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId,
        opportunityId,
        action: save ? 'save' : 'unsave',
      }),
    })
  );
}

// Maps an interest tag to a Tabler icon class so cards render a recognisable
// glyph even though we don't store an icon per opportunity.
export function iconForTags(tags = []) {
  const map = {
    Environment: 'ti-leaf',
    Education: 'ti-school',
    'Food Security': 'ti-bowl',
    Healthcare: 'ti-stethoscope',
    Animals: 'ti-paw',
    Arts: 'ti-palette',
    Youth: 'ti-friends',
    Seniors: 'ti-user',
    Homelessness: 'ti-home-heart',
    Technology: 'ti-code',
  };
  for (const t of tags) {
    if (map[t]) return map[t];
  }
  return 'ti-heart-handshake';
}

// "2h ago" / "3d ago" from a Date or ISO string.
export function relativeTime(date) {
  if (!date) return 'recent';
  const t = typeof date === 'string' ? new Date(date) : date;
  const diff = Math.max(0, Date.now() - t.getTime());
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}
