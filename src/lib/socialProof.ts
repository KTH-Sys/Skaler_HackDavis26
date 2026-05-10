import type { UserDoc } from "@/models/User";

/**
 * Builds the "Maya and N others from your network volunteered here" line.
 * Returns null if nobody in the user's network has volunteered.
 */
export function buildSocialProof(
  volunteerIds: (string | { toString(): string })[],
  networkUsers: UserDoc[]
): string | null {
  const networkIds = new Set(networkUsers.map((u) => String(u._id)));
  const networkById = new Map(networkUsers.map((u) => [String(u._id), u]));
  const matched = volunteerIds.map(String).filter((id) => networkIds.has(id));
  if (matched.length === 0) return null;

  const firstName = (networkById.get(matched[0])?.name ?? "Someone").split(" ")[0];
  if (matched.length === 1) {
    return `${firstName} from your network volunteered here.`;
  }
  const rest = matched.length - 1;
  return `${firstName} and ${rest} ${rest === 1 ? "other" : "others"} from your network volunteered here.`;
}
