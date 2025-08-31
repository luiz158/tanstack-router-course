import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/posts/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      Hello "/posts/"! <br />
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
