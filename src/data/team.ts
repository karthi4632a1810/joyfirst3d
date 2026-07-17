import { teamPhotos } from "./images";

export type TeamMember = {
  name: string;
  role: string;
  photo: string;
};

// PLACEHOLDER team roster — replace with real names, roles and photography.
export const team: TeamMember[] = [
  { name: "Arjun", role: "Founder & Director", photo: teamPhotos[0] },
  { name: "Team Lead", role: "Head of Project Management", photo: teamPhotos[1] },
  { name: "Team Lead", role: "Head of Design", photo: teamPhotos[2] },
  { name: "Team Lead", role: "Head of Civil & MEP", photo: teamPhotos[3] },
];
