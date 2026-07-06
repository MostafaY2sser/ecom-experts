import { Product } from "@/types/product";
import { SelectedItem } from "@/store/useBundleStore";
import SelectedProductItem from "./SelectedProductItem";

export interface SelectedProductsProps {
    groupedProducts: Record<string, (SelectedItem & { product?: Product })[]>;
    stepTitles: Record<string, string>;
    setQuantity: (productId: number, variantId: string, quantity: number) => void;
}

const SelectedProducts = ({
    groupedProducts,
    stepTitles,
    setQuantity,
}: SelectedProductsProps) => {
    return (
        <>
            {Object.entries(groupedProducts).map(([step, products]) => (
                <div
                    key={step}
                    className="border-b border-text-secondary/20 pb-4 mb-4 last:border-b-0 last:pb-0 last:mb-0"
                >
                    <h3 className="text-sm text-text-secondary/40 uppercase mb-1">
                        {stepTitles[step]}
                    </h3>

                    <div className="space-y-3">
                        {products.map((item) => (
                            <SelectedProductItem
                                key={`${item.productId}-${item.variantId}`}
                                item={item}
                                onIncrease={() =>
                                    setQuantity(
                                        item.productId,
                                        item.variantId,
                                        item.quantity + 1
                                    )
                                }
                                onDecrease={() =>
                                    setQuantity(
                                        item.productId,
                                        item.variantId,
                                        item.quantity - 1
                                    )
                                }
                            />
                        ))}
                    </div>
                </div>
            ))}
        </>
    );
};

export default SelectedProducts;
