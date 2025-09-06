import { createFileRoute, Link } from "@tanstack/react-router";
import { getPosts } from "../data/posts";
import z from "zod";
import { zodValidator } from "@tanstack/zod-adapter";

const postsSearchParamsSchema = z.object({
  page: z.number().optional(),
});

export const Route = createFileRoute("/posts/")({
  component: RouteComponent,
  validateSearch: zodValidator(postsSearchParamsSchema),
  beforeLoad: () => {
    return {
      getPosts: getPosts,
    };
  },
  loaderDeps: ({ search }) => ({ page: search.page }),
  loader: async ({ context, deps }) => {
    const { getPosts } = context;
    const posts = await getPosts(deps.page);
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
            {post.id}- {post.title}
          </Link>
        </div>
      ))}
      <br />
      <Link
        from={Route.fullPath}
        to="."
        search={(prev) => ({ page: (prev.page || 1) + 1 })}
      >
        Go to Next Page
      </Link>
    </div>
  );
}
