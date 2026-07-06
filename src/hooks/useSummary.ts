
import { useQuery } from "@tanstack/react-query";
import { getSummary } from "@/api/endpoints/summary";

export const useSummary = () => {
    return useQuery({
        queryKey: ["summary"],
        queryFn: getSummary,
    });
};