import { getRouteApi } from "@tanstack/react-router";

export default function Post() {
  const { useParams } = getRouteApi("/posts/$postId");
  const { postId } = useParams();
  return (
    <div>
      Hello "/posts/$postId"!
      <br /> Post ID: {postId}
    </div>
  );
}
