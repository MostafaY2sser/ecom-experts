import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/api/endpoints/products";
import { Product } from "@/types/product";

export const useProduct = (id: string | undefined) => {
    return useQuery<Product[], Error, Product | undefined>({
        queryKey: ["products"],
        queryFn: getProducts,
        select: (products) => products.find((p) => String(p.id) === String(id)),
    });
};
