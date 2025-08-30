import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/settings")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      Hello "/settings/"!
      <div className="p-2 flex gap-2 mb-4 bg-yellow-600 border-2">
        <Link to="/settings/payment" className="[&.active]:font-bold">
          Payment
        </Link>{" "}
        <Link to="/settings/profile" className="[&.active]:font-bold">
          Profile
        </Link>
      </div>
      <Outlet />
    </div>
  );
}
