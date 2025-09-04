import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/posts_/$postId/edit")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate({
    from: Route.fullPath,
  });
  return (
    <div>
      Hello "/posts/$postId/edit"!
      <br />
      <Link to="/posts">All Posts</Link>
      <br />
      <Link from="/posts/$postId/edit" to="../../../posts">
        All Posts
      </Link>
      <br />
      <Link from={Route.fullPath} to="../../../posts">
        All Posts
      </Link>
      <br />
      <Link to="..">Back to Post</Link>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          await new Promise((resolve) => setTimeout(resolve, 2000));
          navigate({
            to: "..",
          });
        }}
      >
        <button>Submit</button>
      </form>
    </div>
  );
}
