import { createFileRoute } from "@tanstack/react-router";
import Post from "./-components/Post";
import { getPost, getPostComments } from "../data/posts";

export const Route = createFileRoute("/posts/$postId")({
  component: RouteComponent,
  loader: async ({ params }) => {
    const [post, comments] = await Promise.all([
      getPost(+params.postId),
      getPostComments(+params.postId),
    ]);
    return {
      post,
      comments,
    };
  },
});

function RouteComponent() {
  return <Post />;
}
