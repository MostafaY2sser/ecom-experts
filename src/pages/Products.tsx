import StepAccordion from "@/components/products/StepAccordion";
import { useBundleStore } from "@/store/useBundleStore";
import { useProducts } from "@/hooks/useProducts";
import { useSummary } from "@/hooks/useSummary";
import { useInitialSelections } from "@/hooks/useInitialSelections";
import { useEffect, useMemo } from "react";
import ReviewPanel from "@/components/review/ReviewPanel";

const stepTitles: Record<string, string> = {
    cameras: "Cameras",
    sensors: "Sensors",
    accessories: "Accessories",
    plans: "Plan",
};

const Products = () => {

    // const { items, selectedPlanId, setQuantity, saveBundle, checkout} = useBundleStore();
    // To avoid  re-render :------------ 
    const items = useBundleStore(state => state.items);
    const selectedPlanId = useBundleStore(state => state.selectedPlanId);
    const setQuantity = useBundleStore(state => state.setQuantity);
    const saveBundle = useBundleStore(state => state.saveBundle);
    const checkout = useBundleStore(state => state.checkout);

    const { data: products = [] } = useProducts();
    const { data: summary } = useSummary();


    // initialize selected items and plan :----------------------- 
    const { data: initialSelections } = useInitialSelections();
    const initialize = useBundleStore((state) => state.initialize);
    const initialized = useBundleStore((state) => state.initialized);

    useEffect(() => {
        if (!initialSelections || initialized) return;

        initialize(initialSelections);
    }, [initialSelections, initialized, initialize]);
    // initialize selected items and plan :----------------------- 



    // get selected products :-----------------------
    const selectedProducts = useMemo(() => {
        return items.map((item) => {
            const product = products.find(
                (p) => Number(p.id) === Number(item.productId)
            );

            return {
                ...item,
                product,
            };
        });
    }, [items, products]);
    // get selected products :-----------------------


    // get selected plan :-----------------------
    const selectedPlan = useMemo(() => {
        return products.find(
            (p) => p.id === selectedPlanId
        );
    }, [products, selectedPlanId]);
    // get selected plan :-----------------------



    // calculate subtotal  :-----------------------
    const subtotal = useMemo(() => {
        return selectedProducts.reduce((total, item) => {
            if (!item.product) return total;

            if (item.product.discount === 100) {
                return total;
            }

            return total + item.product.price * item.quantity;
        }, 0) + (selectedPlan?.price ?? 0);
    }, [selectedProducts, selectedPlan]);
    // calculate subtotal  :-----------------------


    // compare subtotal :-----------------------
    const compareSubtotal = useMemo(() => {
        return selectedProducts.reduce((total, item) => {
            if (!item.product) return total;

            return (
                total +
                (item.product.comparePrice ?? item.product.price) *
                item.quantity
            );
        }, 0) + (selectedPlan?.comparePrice ?? selectedPlan?.price ?? 0);
    }, [selectedProducts, selectedPlan]);
    // compare subtotal :-----------------------


    // shipping calculations :-----------------------
    const shippingPrice = summary?.shipping.price ?? 0;

    const shippingDiscount = shippingPrice * ((summary?.shipping.discount ?? 0) / 100);

    const finalShipping = shippingPrice - shippingDiscount;
    // shipping calculations :-----------------------



    // product savings :-----------------------
    const productSavings = useMemo(() => {
        return selectedProducts.reduce((total, item) => {
            if (!item.product) return total;

            const compare =
                item.product.comparePrice ?? item.product.price;

            return (
                total +
                (compare - item.product.price) *
                item.quantity
            );
        }, 0) +
            (
                (selectedPlan?.comparePrice ?? selectedPlan?.price ?? 0) -
                (selectedPlan?.price ?? 0)
            );
    }, [selectedProducts, selectedPlan]);

    const totalSavings = productSavings + shippingDiscount;

    const oldTotal = compareSubtotal + shippingPrice;

    const finalTotal = subtotal + finalShipping;


    // group products by step :-----------------------
    const groupedProducts = useMemo(() => {
        return selectedProducts.reduce((acc, item) => {
            const step = item.product?.step;

            if (!step) return acc;

            if (!acc[step]) {
                acc[step] = [];
            }

            acc[step].push(item);

            return acc;
        }, {} as Record<string, typeof selectedProducts>);
    }, [selectedProducts]);
    // group products by step :-----------------------


    return (
        <main className="min-h-screen bg-white">
            <div className="mx-auto flex max-w-[1400px] flex-wrap gap-8 px-3 md:px-6 py-10 items-start">
                {/* Builder Section */}
                <section className="flex-1 overflow-hidden">
                    <StepAccordion />
                </section>
                

                {/* Review Panel */}
                <ReviewPanel
                    selectedProducts={selectedProducts}
                    groupedProducts={groupedProducts}
                    selectedPlan={selectedPlan}
                    summary={summary}
                    stepTitles={stepTitles}
                    setQuantity={setQuantity}
                    checkout={checkout}
                    saveBundle={saveBundle}
                    shippingPrice={shippingPrice}
                    shippingDiscount={shippingDiscount}
                    finalShipping={finalShipping}
                    oldTotal={oldTotal}
                    finalTotal={finalTotal}
                    totalSavings={totalSavings}
                />
            </div>
        </main>
    );
};

export default Products;