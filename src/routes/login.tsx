import { createFileRoute, redirect } from "@tanstack/react-router";
import { zodValidator } from "@tanstack/zod-adapter";
import z from "zod";

const loginSearchParamsSchema = z.object({
  redirect: z.string().optional(),
});

export const Route = createFileRoute("/login")({
  component: RouteComponent,
  validateSearch: zodValidator(loginSearchParamsSchema),
  beforeLoad: ({ context, search }) => {
    if (context.user) {
      throw redirect({ to: search.redirect || "/" });
    }
  },
});

function RouteComponent() {
  const { login } = Route.useRouteContext();
  const { redirect } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <div>
      Hello "/login"!
      <button
        onClick={() => {
          login({ id: "dwdw", name: "Test" });
          navigate({ to: redirect || "/" });
        }}
      >
        Login
      </button>
    </div>
  );
}
