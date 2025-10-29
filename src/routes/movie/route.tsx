import { createFileRoute, Outlet } from "@tanstack/react-router";

const MovieLayout = () => (
  <div className="p-4">
    <Outlet />
  </div>
);

export const Route = createFileRoute("/movie")({
  component: MovieLayout,
});
