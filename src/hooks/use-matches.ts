import { useQuery } from "@tanstack/react-query";
import { fetchMatches } from "@/services/cricket-service";

export function useMatches() {
  return useQuery({
    queryKey: ["matches"],
    queryFn: fetchMatches,
    refetchInterval: 30_000,
    refetchOnWindowFocus: true,
  });
}
