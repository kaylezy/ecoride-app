import { Href } from "expo-router";

export type AppRole = "DRIVER" | "PASSENGER" | "CORPORATE" | "UNASSIGNED";

export const normalizeRole = (role?: string | null): string =>
  typeof role === "string" ? role.trim().toUpperCase() : "";

export const getDashboardHref = (role?: string | null): Href => {
  const normalized = normalizeRole(role);
  if (normalized === "DRIVER") {
    return "/(driver-tabs)" as Href;
  }
  return "/(passenger-tabs)" as Href;
};
