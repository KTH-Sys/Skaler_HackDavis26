/**
 * Wipes and reseeds the database with realistic demo data:
 *   8 users (with cross-network), ~35 opportunities, some prior saves.
 * Run: `npm run seed`
 */
// Env vars come from --env-file=.env.local (set in the npm script).
import mongoose from "mongoose";
import { connectDB } from "../src/lib/db";
import { User } from "../src/models/User";
import { Opportunity } from "../src/models/Opportunity";
import { Save } from "../src/models/Save";

const avatar = (seed: string) => `https://i.pravatar.cc/200?u=${encodeURIComponent(seed)}`;
const photo = (seed: string) => `https://picsum.photos/seed/${encodeURIComponent(seed)}/800/600`;
const logo = (seed: string) => `https://picsum.photos/seed/${encodeURIComponent(seed + "-logo")}/120/120`;

const usersSeed = [
  {
    name: "Maya Chen",
    bio: "Design student, loves shooting community events on film.",
    skills: ["Design", "Photography", "Video Editing"],
    interests: ["Arts", "Youth"],
  },
  {
    name: "Alex Rivera",
    bio: "Backend engineer trying to spend less time staring at a terminal.",
    skills: ["Web Development", "Data Analysis"],
    interests: ["Technology", "Education"],
  },
  {
    name: "Jordan Park",
    bio: "Former teacher, current grad student, always up to mentor.",
    skills: ["Teaching", "Mentoring", "Writing"],
    interests: ["Education", "Youth"],
  },
  {
    name: "Priya Patel",
    bio: "Gardener and home cook. Compost evangelist.",
    skills: ["Gardening", "Cooking"],
    interests: ["Environment", "Food Security"],
  },
  {
    name: "Sam Goldberg",
    bio: "Runs nonprofits in their spare time. Loves a good spreadsheet.",
    skills: ["Event Planning", "Public Speaking", "Fundraising"],
    interests: ["Homelessness", "Healthcare"],
  },
  {
    name: "Riley Nakamura",
    bio: "Cellist who plays at retirement homes on weekends.",
    skills: ["Music", "Teaching"],
    interests: ["Arts", "Seniors"],
  },
  {
    name: "Tyler Brooks",
    bio: "Marketing by day, dog person 24/7.",
    skills: ["Marketing", "Web Development"],
    interests: ["Animals", "Environment"],
  },
  {
    name: "Devon Williams",
    bio: "Line cook with a soft spot for after-school programs.",
    skills: ["Cooking", "Mentoring"],
    interests: ["Food Security", "Youth"],
  },
];

type OppSeed = {
  orgName: string;
  role: string;
  description: string;
  location: string;
  timeCommitment: string;
  skillsNeeded: string[];
  interestTags: string[];
  imgSeed: string;
};

const opportunitiesSeed: OppSeed[] = [
  // Environment
  { orgName: "Putah Creek Council", role: "Creek Cleanup Crew", description: "Pull invasive plants and document wildlife sightings along Putah Creek.", location: "Davis, CA", timeCommitment: "Sat morning, monthly", skillsNeeded: ["Gardening", "Photography"], interestTags: ["Environment"], imgSeed: "creek" },
  { orgName: "Davis Community Garden", role: "Weekend Plot Lead", description: "Help new gardeners get their plots set up and answer questions.", location: "Central Park, Davis", timeCommitment: "3 hrs/week", skillsNeeded: ["Gardening", "Teaching"], interestTags: ["Environment", "Food Security"], imgSeed: "garden" },
  { orgName: "Tree Davis", role: "Tree Planting Captain", description: "Lead a small crew planting native oaks at neighborhood sites.", location: "Davis, CA", timeCommitment: "One Saturday/month", skillsNeeded: ["Gardening", "Public Speaking"], interestTags: ["Environment"], imgSeed: "trees" },
  { orgName: "Yolo Climate Coalition", role: "Climate Fair Tabling", description: "Run an info table at local fairs and chat with curious neighbors.", location: "Yolo County", timeCommitment: "4 hrs, ad hoc", skillsNeeded: ["Public Speaking", "Marketing"], interestTags: ["Environment"], imgSeed: "climate" },
  { orgName: "Davis Recycles", role: "E-Waste Drive Coordinator", description: "Help log and sort electronics at quarterly e-waste drop-offs.", location: "Davis Civic Center", timeCommitment: "Quarterly, full day", skillsNeeded: ["Event Planning"], interestTags: ["Environment"], imgSeed: "ewaste" },

  // Education / Youth
  { orgName: "Code for Kids Davis", role: "After-School Coding Tutor", description: "Teach Scratch and Python basics to 4th-6th graders. Curriculum provided.", location: "Davis Elementary", timeCommitment: "2 hrs/week", skillsNeeded: ["Web Development", "Teaching"], interestTags: ["Education", "Youth", "Technology"], imgSeed: "coding" },
  { orgName: "Davis ESL Center", role: "ESL Conversation Partner", description: "Practice English over coffee with adult learners. No prep needed.", location: "Davis Public Library", timeCommitment: "1 hr/week", skillsNeeded: ["Teaching", "Writing"], interestTags: ["Education"], imgSeed: "esl" },
  { orgName: "Holmes Robotics Club", role: "Robotics Club Mentor", description: "Help middle schoolers debug their FIRST Lego League robots.", location: "Holmes Junior High", timeCommitment: "2 hrs/week, fall", skillsNeeded: ["Teaching", "Mentoring"], interestTags: ["Education", "Youth", "Technology"], imgSeed: "robotics" },
  { orgName: "Yolo Reads", role: "Reading Buddy", description: "Read aloud with K-2 students who are working on fluency.", location: "Davis Public Library", timeCommitment: "1 hr/week", skillsNeeded: ["Teaching"], interestTags: ["Education", "Youth"], imgSeed: "reading" },
  { orgName: "Davis Math Circle", role: "Saturday Math Circle Lead", description: "Run problem-solving sessions for math-curious 5th-8th graders.", location: "UC Davis campus", timeCommitment: "Sat mornings", skillsNeeded: ["Teaching", "Public Speaking"], interestTags: ["Education", "Youth"], imgSeed: "math" },
  { orgName: "Future Pathways", role: "Career-Day Speaker", description: "Talk about your job to a high school class. They want the real story.", location: "Davis Senior High", timeCommitment: "One 45-min session", skillsNeeded: ["Public Speaking", "Mentoring"], interestTags: ["Education", "Youth"], imgSeed: "career" },

  // Food security
  { orgName: "Yolo Food Bank", role: "Mobile Pantry Driver", description: "Drive a van to distribution sites and help unload pallets.", location: "Yolo County", timeCommitment: "4 hrs, weekly", skillsNeeded: ["Event Planning"], interestTags: ["Food Security"], imgSeed: "pantry" },
  { orgName: "Loaves & Fishes", role: "Hot Meal Line Cook", description: "Prep and serve dinner for 200+ guests with a friendly kitchen team.", location: "Sacramento", timeCommitment: "5 hrs, biweekly", skillsNeeded: ["Cooking"], interestTags: ["Food Security", "Homelessness"], imgSeed: "kitchen" },
  { orgName: "Davis Community Fridge", role: "Fridge Restocker", description: "Pick up donations and keep the community fridges clean and stocked.", location: "Davis, CA", timeCommitment: "1 hr, flexible", skillsNeeded: ["Cooking", "Photography"], interestTags: ["Food Security"], imgSeed: "fridge" },
  { orgName: "Davis Farmers Market", role: "Gleaning Volunteer", description: "Collect unsold produce at market close and route it to food pantries.", location: "Central Park, Davis", timeCommitment: "Sat 12-1pm", skillsNeeded: ["Gardening"], interestTags: ["Food Security", "Environment"], imgSeed: "market" },
  { orgName: "FreshEats Project", role: "Nutrition Workshop Instructor", description: "Teach a 45-min cooking class for families on a tight budget.", location: "Davis Rec Center", timeCommitment: "Monthly", skillsNeeded: ["Cooking", "Teaching"], interestTags: ["Food Security", "Education"], imgSeed: "nutrition" },

  // Animals
  { orgName: "Yolo SPCA", role: "Dog Walker", description: "Walk shelter dogs on weekday afternoons. Training provided.", location: "Woodland, CA", timeCommitment: "1 hr, flexible", skillsNeeded: ["Photography"], interestTags: ["Animals"], imgSeed: "dogs" },
  { orgName: "Adopt a Pup", role: "Adoption Event Photographer", description: "Shoot adorable adoptable dog portraits at weekend events.", location: "Davis, CA", timeCommitment: "Sat 10-2", skillsNeeded: ["Photography", "Marketing"], interestTags: ["Animals"], imgSeed: "adopt" },
  { orgName: "Sierra Wildlife Rescue", role: "Wildlife Intake Assistant", description: "Help log incoming animals and update the medical tracking sheet.", location: "Davis, CA", timeCommitment: "4 hrs/week", skillsNeeded: ["Data Analysis"], interestTags: ["Animals"], imgSeed: "wildlife" },

  // Healthcare / Seniors
  { orgName: "Hospice of Davis", role: "Patient Companion", description: "Sit with patients, read aloud, or just listen. Empathy > experience.", location: "Davis, CA", timeCommitment: "2 hrs/week", skillsNeeded: ["Public Speaking", "Music"], interestTags: ["Healthcare", "Seniors"], imgSeed: "hospice" },
  { orgName: "Sutter Senior Center", role: "Tech Help Desk Volunteer", description: "Help seniors troubleshoot phones, email, and video calls.", location: "Davis, CA", timeCommitment: "2 hrs/week", skillsNeeded: ["Web Development", "Teaching", "Mentoring"], interestTags: ["Seniors", "Technology"], imgSeed: "techhelp" },
  { orgName: "Memory Cafe Davis", role: "Activity Host", description: "Lead music and storytelling sessions for folks living with dementia.", location: "Davis Senior Center", timeCommitment: "Biweekly, 90 min", skillsNeeded: ["Music", "Event Planning"], interestTags: ["Seniors", "Healthcare"], imgSeed: "memory" },
  { orgName: "Senior Rides Yolo", role: "Medical Ride Driver", description: "Drive seniors to medical appointments. You set your availability.", location: "Yolo County", timeCommitment: "Flexible", skillsNeeded: ["Public Speaking"], interestTags: ["Seniors", "Healthcare"], imgSeed: "rides" },

  // Arts
  { orgName: "Davis Mural Project", role: "Mural Assistant", description: "Help prep walls, mix paint, and fill in sections under a lead artist.", location: "Davis, CA", timeCommitment: "Weekend project", skillsNeeded: ["Design", "Photography"], interestTags: ["Arts"], imgSeed: "mural" },
  { orgName: "Davis Open Mic", role: "Open Mic Emcee", description: "Host the monthly open mic night and keep the vibes warm.", location: "Sudwerk, Davis", timeCommitment: "Monthly, 3 hrs", skillsNeeded: ["Public Speaking", "Music"], interestTags: ["Arts"], imgSeed: "openmic" },
  { orgName: "Yolo Documentary Co-op", role: "Documentary Editor", description: "Edit interview footage for a short film about local farmworkers.", location: "Remote", timeCommitment: "Project-based", skillsNeeded: ["Video Editing", "Writing"], interestTags: ["Arts"], imgSeed: "docu" },
  { orgName: "Davis Musical Theater", role: "Stage Crew", description: "Set changes, lighting cues, and the occasional cameo as a tree.", location: "Veterans Memorial Theater", timeCommitment: "Show run, 2 weeks", skillsNeeded: ["Event Planning"], interestTags: ["Arts"], imgSeed: "stage" },

  // Homelessness
  { orgName: "Davis Backpack Drive", role: "Drive Captain", description: "Coordinate donation pickups and pack 200 backpacks for the school year.", location: "Davis, CA", timeCommitment: "Aug, 10 hrs total", skillsNeeded: ["Fundraising", "Marketing"], interestTags: ["Homelessness", "Youth"], imgSeed: "backpacks" },
  { orgName: "Yolo Resource Fair", role: "Greeter & Guide", description: "Welcome guests and walk them to the right service tables.", location: "Woodland, CA", timeCommitment: "One-time, 4 hrs", skillsNeeded: ["Public Speaking"], interestTags: ["Homelessness"], imgSeed: "fair" },
  { orgName: "Interfaith Rotating Shelter", role: "Overnight Host", description: "Stay overnight at a host site, prep breakfast, lock up in the morning.", location: "Davis, CA", timeCommitment: "Overnight, winter only", skillsNeeded: ["Public Speaking"], interestTags: ["Homelessness"], imgSeed: "shelter" },

  // Technology
  { orgName: "Davis Nonprofit Tech", role: "Nonprofit Website Builder", description: "Build a simple, accessible site for a small local nonprofit.", location: "Remote", timeCommitment: "10-15 hrs total", skillsNeeded: ["Web Development", "Design"], interestTags: ["Technology"], imgSeed: "website" },
  { orgName: "Yolo Food Bank", role: "Data Dashboard Builder", description: "Help build a Looker dashboard tracking distributions and inventory.", location: "Remote", timeCommitment: "Project, ~20 hrs", skillsNeeded: ["Data Analysis", "Web Development"], interestTags: ["Technology", "Food Security"], imgSeed: "dashboard" },
  { orgName: "Davis Arts Collective", role: "Newsletter Editor", description: "Edit and send the monthly newsletter to 2,000 art-curious neighbors.", location: "Remote", timeCommitment: "3 hrs/month", skillsNeeded: ["Writing", "Marketing"], interestTags: ["Arts"], imgSeed: "newsletter" },

  // Fundraising / Events
  { orgName: "PTA Bake Sale", role: "Bake Sale Coordinator", description: "Organize a bake sale to fund the elementary school's library.", location: "Davis, CA", timeCommitment: "One Saturday", skillsNeeded: ["Cooking", "Fundraising", "Event Planning"], interestTags: ["Education", "Youth"], imgSeed: "bakesale" },
  { orgName: "Yolo Charity 5K", role: "Race Day Volunteer", description: "Hand out water, cheer runners on, and help set up the finish line.", location: "Davis, CA", timeCommitment: "One Saturday", skillsNeeded: ["Event Planning", "Photography"], interestTags: ["Healthcare"], imgSeed: "5k" },
];

async function run() {
  await connectDB();

  await Promise.all([User.deleteMany({}), Opportunity.deleteMany({}), Save.deleteMany({})]);

  // Insert users without networks first so we have IDs to reference.
  const userDocs = await User.insertMany(
    usersSeed.map((u) => ({ ...u, avatarUrl: avatar(u.name) }))
  );
  const userIds = userDocs.map((u) => u._id);

  // Build a small social graph: each user follows 3 random others.
  await Promise.all(
    userDocs.map(async (u) => {
      const others = userIds.filter((id) => !id.equals(u._id));
      const network = pickN(others, 3);
      u.network = network;
      await u.save();
    })
  );

  // Insert opportunities, attaching 0-4 random users as prior volunteers.
  const oppDocs = await Opportunity.insertMany(
    opportunitiesSeed.map((o) => ({
      orgName: o.orgName,
      orgLogoUrl: logo(o.orgName),
      role: o.role,
      description: o.description,
      imageUrl: photo(o.imgSeed),
      location: o.location,
      timeCommitment: o.timeCommitment,
      skillsNeeded: o.skillsNeeded,
      interestTags: o.interestTags,
      volunteers: pickN(userIds, randInt(0, 4)),
    }))
  );

  // Sprinkle a few prior saves so the saved screen isn't empty on demo day.
  const saves: { userId: typeof userIds[number]; opportunityId: typeof oppDocs[number]["_id"]; action: "save" | "skip" }[] = [];
  for (const u of userDocs) {
    const sample = pickN(oppDocs, 3);
    for (const o of sample) {
      saves.push({ userId: u._id, opportunityId: o._id, action: "save" });
    }
  }
  if (saves.length) await Save.insertMany(saves, { ordered: false }).catch(() => {});

  console.log(`Seeded ${userDocs.length} users, ${oppDocs.length} opportunities, ${saves.length} saves.`);
  await mongoose.disconnect();
}

function randInt(lo: number, hi: number) {
  return Math.floor(Math.random() * (hi - lo + 1)) + lo;
}

function pickN<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  const out: T[] = [];
  while (out.length < n && copy.length) {
    const i = Math.floor(Math.random() * copy.length);
    out.push(copy.splice(i, 1)[0]);
  }
  return out;
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
