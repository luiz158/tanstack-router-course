import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/products/")({
  component: RouteComponent,
  validateSearch: (search: Record<string, unknown>) => {
    return {
      sort_by: (search.sort_by as string) || "",
    };
  },
});

function RouteComponent() {
  const search = Route.useSearch();
  console.log(search);
  return <div>Hello "/products/"!</div>;
}
