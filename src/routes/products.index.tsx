import { createFileRoute, Link } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import z from "zod";

const productSearchParamsSchema = z.object({
  sort_by: fallback(z.enum(["newest", "oldest", "price"]), "newest").default(
    "newest"
  ),
  product_type: z.enum(["shoes", "t-shirts"]).default("shoes"),
  pagination: z
    .object({
      page: z.number().default(1),
      pageSize: z.number().default(10),
    })
    .default({}),
  colors: z.array(z.enum(["red", "blue", "green"])).optional(),
  sale: z.boolean().default(true),
});

export const Route = createFileRoute("/products/")({
  component: RouteComponent,
  validateSearch: zodValidator(productSearchParamsSchema),
  errorComponent: () => <p>Error.</p>,
});

function RouteComponent() {
  const search = Route.useSearch();
  console.log(search);
  return (
    <div>
      Hello "/products/"!
      <br />
      <Link
        to="."
        search={(prev) => ({
          ...prev,
          pagination: {
            ...prev.pagination,
            page: (prev.pagination?.page || 1) + 1,
          },
        })}
      >
        Go to Next Page
      </Link>
    </div>
  );
}
