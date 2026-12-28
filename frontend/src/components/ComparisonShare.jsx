"use client";

import useCopyLink from "@/lib/useCopyLink";

export default function ComparisonShare({
  title,
  slug,
  siteUrl,
}) {
  const comparisonUrl =
    `${siteUrl}/comparisons/${encodeURIComponent(slug)}`;

  const encodedUrl =
    encodeURIComponent(comparisonUrl);

  const encodedTitle =
    encodeURIComponent(title || "");

  const { copied, copyLink } = useCopyLink(comparisonUrl);

  return (
    <div className="comparison-share">

      <span>SHARE THIS COMPARISON</span>

      <div className="comparison-share-buttons">

        <a
          href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Share on X
        </a>

        <a
          href={`https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Reddit
        </a>

        <button
          type="button"
          onClick={copyLink}
        >
          {copied ? "Copied!" : "Copy Link"}
        </button>

      </div>

    </div>
  );
}