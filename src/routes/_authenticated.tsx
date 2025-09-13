import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated")({
  component: RouteComponent,
  beforeLoad: ({ context }) => {
    if (!context.user) {
      throw new Error("Auth Error");
    }
  },
  errorComponent: () => <div>Please login to access this content.</div>,
  // beforeLoad: ({ context, location }) => {
  //   if (!context.user) {
  //     throw redirect({
  //       to: "/login",
  //       search: {
  //         redirect: location.href,
  //       },
  //     });
  //   }
  // },
});

function RouteComponent() {
  return <Outlet />;
}
