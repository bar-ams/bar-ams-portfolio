import { content } from "./content";

export const site = {
  name: content.site.name,
  tagline: content.site.tagline,
  description: content.site.description,
  githubOrgUrl: content.site.githubOrgUrl,
  linkedinUrl: content.site.linkedinUrl,
  brandImage: content.site.brandImage,
} as const;

export const navLinks = content.components.menu.links;

export const highlights = content.pages.home.readiness.highlights;

export const processSteps = content.pages.home.management.steps;
