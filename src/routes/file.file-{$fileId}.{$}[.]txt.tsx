import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/file/file-{$fileId}/{$}.txt")({
  component: RouteComponent,
});

function RouteComponent() {
  const { _splat, fileId } = Route.useParams();
  return (
    <div>
      Hello "/file/$"! <br /> File Path: {_splat} <br /> File ID: {fileId}
    </div>
  );
}
