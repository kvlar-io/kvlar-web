import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Updates, tutorials, and insights about AI agent security from the Kvlar team.",
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="mb-2 text-4xl font-bold tracking-tight">Blog</h1>
      <p className="mb-12 text-lg text-text-muted">
        Updates, tutorials, and insights about AI agent security.
      </p>

      {posts.length === 0 ? (
        <p className="text-text-muted">No posts yet. Check back soon.</p>
      ) : (
        <div className="space-y-8">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent/30"
            >
              <Link href={`/blog/${post.slug}`}>
                <time className="text-sm text-text-muted">
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <h2 className="mt-2 text-xl font-semibold tracking-tight group-hover:text-accent">
                  {post.title}
                </h2>
                <p className="mt-2 text-text-muted">{post.description}</p>
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
