import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/destinations/$continent")({
  component: () => <Outlet />,
});
