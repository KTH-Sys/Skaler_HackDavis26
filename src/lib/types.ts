export type UserSummary = {
  _id: string;
  name: string;
  avatarUrl: string;
  bio?: string;
  skills?: string[];
  interests?: string[];
};

export type FeedItem = {
  id: string;
  orgName: string;
  orgLogoUrl: string;
  role: string;
  description: string;
  imageUrl: string;
  location: string;
  timeCommitment: string;
  skillsNeeded: string[];
  interestTags: string[];
  score: number;
  reason: string;
  socialProof: string | null;
  saved: boolean;
};

export type SavedItem = {
  id: string;
  orgName: string;
  orgLogoUrl: string;
  role: string;
  imageUrl: string;
  location: string;
  timeCommitment: string;
};
