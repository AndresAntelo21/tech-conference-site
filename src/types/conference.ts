export type ConferenceDay = 1 | 2 | 3;
export interface ConferenceLocation {
  venue: string;
  city: string;
  cityAbbreviation: string;
  state: string;
}
export interface Conference {
  name: string;
  brandCode: string;
  tagline: string;
  startDate: string;
  endDate: string;
  location: ConferenceLocation;
}
export interface Track {
  id: string;
  name: string;
  description: string;
  color: string;
}
export interface Speaker {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  bio: string;
  featured: boolean;
}
export interface Talk {
  id: string;
  title: string;
  speakerId: Speaker["id"];
  day: ConferenceDay;
  trackId: Track["id"];
  startTime: string;
  endTime: string;
  location: string;
  description: string;
  highlighted: boolean;
}
export interface ConferenceData {
  conference: Conference;
  tracks: Track[];
  speakers: Speaker[];
  talks: Talk[];
}
export interface Session extends Talk {
  speaker: Speaker;
  track: Track;
}
