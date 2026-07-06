import { axiosClient } from "@/api/axiosClient";
import { API_ENDPOINTS } from "@/constants/api";
import { Summary } from "@/types/bundle";

export const getSummary = async () => {
    
    const { data } = await axiosClient.get<Summary>(API_ENDPOINTS.summary);
    return data;
};