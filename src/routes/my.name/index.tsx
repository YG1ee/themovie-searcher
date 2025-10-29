import { createFileRoute } from "@tanstack/react-router";

const RouteComponent = () => <div>Hello "/my/name/"!</div>;

export const Route = createFileRoute("/my/name/")({
  component: RouteComponent,
});
