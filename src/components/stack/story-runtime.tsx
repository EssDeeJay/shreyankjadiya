"use client";

import { useEffect } from "react";
import { setupStory } from "./setup";

/**
 * On a full page load the printed script has already run and this finds it
 * running. It matters when someone arrives from another page on the site.
 */
export function StoryRuntime() {
  useEffect(() => setupStory(), []);
  return null;
}
