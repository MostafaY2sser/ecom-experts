import { Product, Step } from "./product";

export interface Shipping {
    title: string;
    price: number;
    image: string;
    discount:number;
}

export interface Guarantee {
    title: string;
}

export interface Financing {
    title: string;
}

export interface Summary {
    shipping: Shipping;
    guarantee: Guarantee;
    financing: Financing;
}

export interface Settings {
    currency: string;
    checkoutLabel: string;
    saveSystemLabel: string;
}

export interface InitialSelection {
    productId: number;
    variantId?: string;
    quantity?: number;
}

export interface InitialSelections {
    cameras: InitialSelection[];
    plans: InitialSelection[];
    sensors: InitialSelection[];
    accessories: InitialSelection[];
}

export interface BundleData {
    steps: Step[];
    products: Product[];
    initialSelections: InitialSelections;
    summary: Summary;
    settings: Settings;
}