import { create } from "zustand";
import { toast } from "sonner";

export type SelectedItem = {
    productId: number;
    quantity: number;
    variantId: string;
};

type InitialSelections = {
    cameras: SelectedItem[];
    sensors: SelectedItem[];
    accessories: SelectedItem[];
    plans: {
        productId: number;
    }[];
};

type BundleStore = {
    items: SelectedItem[];
    selectedPlanId: number | null;

    // set product quantity and variant :-----
    setQuantity: (productId: number, variantId: string, quantity: number) => void;

    setPlan: (productId: number) => void;

    initialize: (data: InitialSelections) => void;
    initialized: boolean;

    reset: () => void;

    saveBundle: () => void;

    checkout: () => void;
};

// export const useBundleStore = create<BundleStore>((set) => ({
export const useBundleStore = create<BundleStore>((set, get) => ({

    // selected items :-----
    items: [],

    // initialize check :-----
    initialized: false,

    // selected plan :-----
    selectedPlanId: null,

    setQuantity: (productId, variantId, quantity) =>
        set((state) => {

            if (quantity <= 0) {
                toast.success("Product removed from bundle");

                return {
                    items: state.items.filter(
                        (item) =>
                            !(
                                item.productId === productId &&
                                item.variantId === variantId
                            )
                    ),
                };
            }

            const exists = state.items.find(
                (item) =>
                    item.productId === productId &&
                    item.variantId === variantId
            );

            if (exists) {
                toast.success("Product quantity updated");

                return {
                    items: state.items.map((item) =>
                        item.productId === productId &&
                        item.variantId === variantId
                            ? { ...item, quantity }
                            : item
                    ),
                };
            }

            toast.success("Product added to bundle");

            return {
                items: [
                    ...state.items,
                    {
                        productId,
                        variantId,
                        quantity,
                    },
                ],
            };
        }),


    // set plan :-----
    setPlan: (productId) => {
        toast.success("Plan selected");

        set({
            selectedPlanId: productId,
        });
    },


    // initialize selected items and plan from api :-----
    initialize: (data) => {
         const saved = localStorage.getItem("bundle-storage"); 

         if (saved) { 
            const parsed = JSON.parse(saved); 
        
            set({ 
                initialized: true, 
                items: parsed.items, 
                selectedPlanId: parsed.selectedPlanId, 
            });
                return; 
        } 
        
        set({ 
            initialized: true, 
            items: [ ...data.cameras, ...data.sensors, ...data.accessories, ], 
            selectedPlanId: data.plans[0]?.productId ?? null, 
        }); 
    },


    // Save bundle :-----
    saveBundle: () => {
        const { items, selectedPlanId } = get();

        localStorage.setItem(
            "bundle-storage",
            JSON.stringify({
                items,
                selectedPlanId,
            })
        );

        toast.success("Bundle saved successfully");
    },


    // final checkout after payment :-----
    checkout: () => {
        localStorage.removeItem("bundle-storage");

        set({
            items: [],
            selectedPlanId: null,
        });

        toast.success("Payment completed successfully!");
    },


    // reset selected items and plan :-----
    reset: () => {
        toast.success("Bundle reset");

        set({
            items: [],
            selectedPlanId: null,
        });
    },

}));
    