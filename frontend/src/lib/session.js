const KEY_USER = 'skaler.userId';
const KEY_ROLE = 'skaler.role';
const KEY_ORG = 'skaler.orgName';

export function getUserId() {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(KEY_USER);
}

export function setUserId(id) {
  window.localStorage.setItem(KEY_USER, id);
}

export function clearUserId() {
  window.localStorage.removeItem(KEY_USER);
  window.localStorage.removeItem(KEY_ROLE);
  window.localStorage.removeItem(KEY_ORG);
}

// Role: 'volunteer' (default) or 'organizer'.
export function getRole() {
  if (typeof window === 'undefined') return 'volunteer';
  return window.localStorage.getItem(KEY_ROLE) || 'volunteer';
}

export function setRole(role) {
  window.localStorage.setItem(KEY_ROLE, role);
}

// Set when an organizer signs in — names the org they manage.
export function getOrgName() {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(KEY_ORG);
}

export function setOrgName(name) {
  window.localStorage.setItem(KEY_ORG, name);
}
