"use client";

import { useEffect } from "react";
import { trackProjectView } from "@/lib/analytics";

interface ProjectViewTrackerProps {
  slug: string;
  title: string;
  category: string;
}

export function ProjectViewTracker({
  slug,
  title,
  category,
}: ProjectViewTrackerProps) {
  useEffect(() => {
    trackProjectView({
      project_slug: slug,
      project_title: title,
      project_category: category,
    });
  }, [slug, title, category]);

  return null;
}
