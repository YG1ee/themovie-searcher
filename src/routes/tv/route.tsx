import { createFileRoute, Outlet } from "@tanstack/react-router";

const TvLayout = () => (
  <div className="p-4">
    <Outlet />
  </div>
);

export const Route = createFileRoute("/tv")({
  component: TvLayout,
});
