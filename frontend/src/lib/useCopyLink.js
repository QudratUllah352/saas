"use client";

import { useState } from "react";

// Shared behavior for the review, blog and comparison share controls.
export default function useCopyLink(url) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return { copied, copyLink };
}
