export const SUBSTACK_URL = "https://andyquach.substack.com";

export type Post = {
  title: string;
  date: string; // ISO YYYY-MM-DD
  url: string;
  blurb: string;
};

// The Writing section and its nav link render only when this has entries.
// Publish on Substack first, then add the post here and push.
export const POSTS: Post[] = [];
