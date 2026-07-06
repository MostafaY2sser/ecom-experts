
import { useQuery } from "@tanstack/react-query";
import { getInitialSelections } from "@/api/endpoints/initialSelections";

export const useInitialSelections = () => {
    return useQuery({
        queryKey: ["initialSelections"],
        queryFn: getInitialSelections,
    });
};