import { useQuery } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useGetAllTributes() {
  const { actor, isFetching } = useActor();
  return useQuery<string[]>({
    queryKey: ["tributes"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getAllTributes();
      return result;
    },
    enabled: !!actor && !isFetching,
  });
}
