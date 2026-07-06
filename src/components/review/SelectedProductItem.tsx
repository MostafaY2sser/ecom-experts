import { Product } from "@/types/product";
import { SelectedItem } from "@/store/useBundleStore";
import { QuantityStepper } from "../products/QuantityStepper";

export interface SelectedProductItemProps {
    item: SelectedItem & { product?: Product };
    onIncrease: () => void;
    onDecrease: () => void;
}

const SelectedProductItem = ({ item, onIncrease, onDecrease }: SelectedProductItemProps) => {
    const getVariantImage = (
        product: Product | undefined,
        variantId?: string
    ) => {
        if (!product) return "";

        const variant = product.variants.find(
            (v) => v.id === variantId
        );

        return variant?.image ?? product.image;
    };

    return (
        <div className="flex items-center gap-3 justify-between">
            <div className="flex items-center gap-2 flex-1">
                <div className="w-10 h-10 bg-white rounded-md overflow-hidden">
                    <img
                        src={getVariantImage(item.product, item.variantId)}
                        alt={item.product?.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        decoding="async"
                    />
                </div>

                <div>
                    <p className="text-sm text-text-primary font-medium">
                        {item.product?.name}
                    </p>

                    <p className="text-sm text-text-secondary">
                        {item.variantId && `• ${item.variantId}`}
                    </p>
                </div>
            </div>

            <QuantityStepper
                quantity={item.quantity}
                buttonbg="bg-white"
                onIncrease={onIncrease}
                onDecrease={onDecrease}
            />

            <div className="text-right">
                {item.product?.comparePrice && (
                    <p className="text-sm text-text-secondary font-medium line-through">
                        ${(item.product.comparePrice * item.quantity).toFixed(2)}
                    </p>
                )}

                <p className="text-base text-primary font-semibold">
                    {item.product?.discount === 100 ? (
                        <span>FREE</span>
                    ) : (
                        `$${((item.product?.price ?? 0) * item.quantity).toFixed(2)}`
                    )}
                </p>
            </div>
        </div>
    );
};

export default SelectedProductItem;
