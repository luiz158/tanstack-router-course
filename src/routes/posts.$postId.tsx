import {
  CatchBoundary,
  createFileRoute,
  useRouter,
} from "@tanstack/react-router";
import Post from "./-components/Post";
import { getPost, getPostComments } from "../data/posts";

export const Route = createFileRoute("/posts/$postId")({
  component: RouteComponent,
  onError: (error) => {
    console.error("Error loading post:", error);
  },
  onCatch: (error) => {
    console.error("onCatch", error);
  },
  notFoundComponent: () => <div>Post Not Found</div>,
  errorComponent: ({ error, reset }) => {
    const router = useRouter();
    return (
      <div>
        {error.message} <br />
        <button
          onClick={() => {
            router.invalidate();
          }}
        >
          Retry
        </button>
      </div>
    );
  },
  pendingComponent: () => <div>Loading...</div>,
  pendingMs: 0,
  pendingMinMs: 500,
  loader: async ({ params }) => {
    await new Promise((r) => setTimeout(r, 3000));
    const commentsPromise = getPostComments(+params.postId);
    const post = await getPost(+params.postId);

    return {
      post,
      commentsPromise,
    };
  },
});

function RouteComponent() {
  return <Post />;
}
