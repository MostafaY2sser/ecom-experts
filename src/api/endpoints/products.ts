
import { axiosClient } from "@/api/axiosClient";
import { API_ENDPOINTS } from "@/constants/api";
import { Product } from "@/types/product";


export const getProducts = async () => {
  
    const { data } = await axiosClient.get<Product[]>(API_ENDPOINTS.products);

    return data;
};


