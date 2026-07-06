export interface ProductVariant {
    id: string;
    label: string;
    image: string;
}

export interface Product {
    id: number;
    step: string;
    name: string;
    slug: string;
    description: string;
    image: string;
    learnMore: string;
    price: number;
    comparePrice: number | null;
    discount: number | null;
    variants: ProductVariant[];
    key: string;
}


export interface  Step  {
    id: number;
    title: string;
    current: boolean;
    icon: string;
    selectedCount: number;
    key: string;
};


