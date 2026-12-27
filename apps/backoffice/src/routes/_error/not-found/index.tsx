import { createFileRoute } from "@tanstack/react-router";
import { NotFoundPage } from "@/routes/_error/not-found/-components/not-found-page";

export const Route = createFileRoute("/_error/not-found/")({
  component: NotFoundPage,
});
