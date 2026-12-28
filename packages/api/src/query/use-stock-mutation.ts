import {
  type MutationFunction,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

/** For changes to orders or products: they share the stock, so both are loaded again. */
export function useStockMutation<TData, TInput>(
  mutationKey: string[],
  mutationFn: MutationFunction<TData, TInput>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    mutationKey,
    onSettled: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ["orders"] }),
        queryClient.invalidateQueries({ queryKey: ["products"] }),
      ]),
  });
}
