import { createFileRoute, Link } from "@tanstack/react-router";
import { getPosts } from "../data/posts";

export const Route = createFileRoute("/posts/")({
  component: RouteComponent,
  beforeLoad: () => {
    return {
      getPosts: getPosts,
    };
  },
  loader: async ({ context }) => {
    const { getPosts } = context;
    const posts = await getPosts();
    return {
      posts: posts.posts,
    };
  },
});

function RouteComponent() {
  const { posts } = Route.useLoaderData();
  return (
    <div>
      Hello "/posts/"! <br />
      {posts.map((post) => (
        <div key={post.id}>
          <Link
            to={`/posts/$postId`}
            params={{ postId: String(post.id) }}
            className="underline font-bold text-lg"
          >
            {post.title}
          </Link>
        </div>
      ))}
      <br />
      <Link
        to="/posts/$postId"
        params={{
          postId: "434",
        }}
      >
        Go to Post
      </Link>
      <Link
        to="/posts/$postId"
        params={(prev) => ({ ...prev, postId: "34435" })}
      >
        Go to Post
      </Link>
    </div>
  );
}
