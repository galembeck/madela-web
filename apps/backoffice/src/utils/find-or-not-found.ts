import { ApiError } from "@madela/api/client/api-error";
import { HTTP_STATUS } from "@madela/shared/constants/http-status";
import { notFound } from "@tanstack/react-router";

/** Shows the route's "not found" screen when the API doesn't have the record. */
export async function findOrNotFound<TData>(request: Promise<TData>) {
  try {
    return await request;
  } catch (error) {
    if (error instanceof ApiError && error.status === HTTP_STATUS.NOT_FOUND) {
      throw notFound();
    }

    throw error;
  }
}
