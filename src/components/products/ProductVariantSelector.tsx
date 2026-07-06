import clsx from "clsx";
import { ProductVariant } from "@/types/product";

type Props = {
    variants: ProductVariant[];
    selectedVariant: string;
    onSelectVariant: (variantId: string) => void;
};

const ProductVariantSelector = ({ variants , selectedVariant , onSelectVariant }: Props) => {


    return (
        <div className="py-1">
            <div className="flex gap-2">
                {variants.map((variant) => (
                    <button
                        key={variant.id}
                        onClick={() => onSelectVariant(variant.id)}
                        className={clsx(
                            "flex items-center gap-1 rounded-sm border px-2 py-[6px] transition-all duration-300",
                            selectedVariant === variant.id
                                ? "border-success bg-success/5"
                                : "border-text-secondary/20 hover:border-success/40"
                        )}
                    >
                        <img
                            src={variant.image}
                            alt={variant.label}
                            className="h-4 w-4 object-cover"
                        />

                        <span className="text-xs font-medium text-text-primary">
                            {variant.label}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ProductVariantSelector;