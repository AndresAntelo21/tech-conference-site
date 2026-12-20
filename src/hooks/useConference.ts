import { useOutletContext } from "react-router";
import type { ConferenceData, Session } from "@/types/conference";
export interface Site extends ConferenceData {
  sessions: Session[];
  saved: string[];
  toggle: (id: string) => void;
}
export function useConference() {
  return useOutletContext<Site>();
}
