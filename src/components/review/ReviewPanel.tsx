import { Product } from "@/types/product";
import { SelectedItem } from "@/store/useBundleStore";
import { Summary } from "@/types/bundle";
import SelectedProducts from "./SelectedProducts";
import SelectedPlan from "./SelectedPlan";
import ShippingSection from "./ShippingSection";
import OrderSummary from "./OrderSummary";
import ReviewActions from "./ReviewActions";

export interface ReviewPanelProps {
    selectedProducts: (SelectedItem & { product?: Product })[];
    groupedProducts: Record<string, (SelectedItem & { product?: Product })[]>;
    selectedPlan?: Product;
    summary?: Summary;
    stepTitles: Record<string, string>;
    setQuantity: (productId: number, variantId: string, quantity: number) => void;
    checkout: () => void;
    saveBundle: () => void;
    shippingPrice: number;
    shippingDiscount: number;
    finalShipping: number;
    oldTotal: number;
    finalTotal: number;
    totalSavings: number;
}

const ReviewPanel = ({
    selectedProducts,
    groupedProducts,
    selectedPlan,
    summary,
    stepTitles,
    setQuantity,
    checkout,
    saveBundle,
    shippingPrice,
    shippingDiscount,
    finalShipping,
    oldTotal,
    finalTotal,
    totalSavings,
}: ReviewPanelProps) => {
    return (
        <aside className="w-full max-w-[399px] rounded-xl p-4 bg-secondary">
            <div className="mb-6">
                <span className="text-text-secondary text-sm uppercase tracking-widest">Review</span>
                <h1 className="text-2xl font-semibold text-text-primary mt-4">Your security system</h1>
                <p className="text-text-secondary text-sm font-medium pr-12">
                    Review your personalized protection system designed to keep what matters most safe.
                </p>
            </div>

            <div>
                {selectedProducts.length === 0 ? (
                    <div className="flex py-16 items-center justify-center">
                        <p className="text-primary text-xl font-medium">No items selected yet.</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        <SelectedProducts
                            groupedProducts={groupedProducts}
                            stepTitles={stepTitles}
                            setQuantity={setQuantity}
                        />

                        <SelectedPlan selectedPlan={selectedPlan} />

                        <ShippingSection
                            summary={summary}
                            shippingPrice={shippingPrice}
                            shippingDiscount={shippingDiscount}
                            finalShipping={finalShipping}
                        />

                        <OrderSummary
                            financingTitle={summary?.financing.title}
                            oldTotal={oldTotal}
                            finalTotal={finalTotal}
                            totalSavings={totalSavings}
                        />

                        <ReviewActions
                            onCheckout={checkout}
                            onSaveBundle={saveBundle}
                        />
                    </div>
                )}
            </div>
        </aside>
    );
};

export default ReviewPanel;
