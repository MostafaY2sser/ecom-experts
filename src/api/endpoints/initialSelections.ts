import { axiosClient } from "@/api/axiosClient";
import { InitialSelections } from "@/types/bundle";

export const getInitialSelections = async () => {
    
    const { data } = await axiosClient.get<InitialSelections>("/initialSelections");
    return data;
};