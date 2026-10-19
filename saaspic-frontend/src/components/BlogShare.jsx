"use client";

import useCopyLink from "@/lib/useCopyLink";

export default function BlogShare({
    title,
    slug,
    siteUrl,
}) {
    const blogUrl = `${siteUrl}/blogs/${encodeURIComponent(slug)}`;

    const encodedUrl =
        encodeURIComponent(blogUrl);

    const encodedTitle =
        encodeURIComponent(title || "");

    const { copied, copyLink } = useCopyLink(blogUrl);

    return (
        <div className="blog-share">
            <span>SHARE THIS ARTICLE</span>

            <div className="blog-share-buttons">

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
                    {copied
                        ? "Copied!"
                        : "Copy Link"}
                </button>

            </div>
        </div>
    );
}