import ProductVariantSelector from "./ProductVariantSelector";
import { QuantityStepper } from "./QuantityStepper";
import { ProductPrice } from "./ProductPrice";
import { Product } from "@/types/product";
import { useBundleStore } from "@/store/useBundleStore";
import { useCallback, useMemo, useState } from "react";

import { Link } from "react-router-dom";

type Props = {
    product: Product;
    stepKey: string;
};


const ProductCard = ({ product , stepKey  }: Props) => {

    // set first variant as selected on load :-
    const [selectedVariant, setSelectedVariant] = useState<string>(product.variants[0]?.id ?? "");

    // get store
    // const { items, selectedPlanId, setQuantity, setPlan } = useBundleStore();
    
    // to avoid re-render :-----------
    const items = useBundleStore(state => state.items);
    const selectedPlanId = useBundleStore(state => state.selectedPlanId);
    const setQuantity = useBundleStore(state => state.setQuantity);
    const setPlan = useBundleStore(state => state.setPlan);


    // get current quantity for this variant :--
    const quantity = useMemo(() => 
        items.find(
            item =>
                item.productId === product.id &&
                item.variantId === selectedVariant
        )?.quantity ?? 0, 
    [items, product.id, selectedVariant]);

    // increase quantity :--
    const handleIncreaseQuantity = useCallback(() => {
        setQuantity(product.id, selectedVariant, quantity + 1);
    }, [setQuantity, product.id, selectedVariant, quantity]);

    // decrease quantity :--
    const handleDecreaseQuantity = useCallback(() => {
        if (quantity > 0) {
            setQuantity(product.id, selectedVariant, quantity - 1);
        }
    }, [setQuantity, product.id, selectedVariant, quantity]);

    // check if the plan is selected
    const isSelectedPlan =
    stepKey === "plans" && selectedPlanId === product.id;

    const buttonbg = "bg-[#F0F4F7]";
    

    // current selected variant
    const currentVariant = useMemo(() => product.variants.find(
        (variant) => variant.id === selectedVariant
    ), [product.variants, selectedVariant]);

    // image to display
    const currentImage = currentVariant?.image ?? product.image;


    return (
        <div className={`relative rounded-lg bg-white py-1 px-3 transition-all flex items-center gap-2 border-2
            ${
                stepKey === "plans"
                    ? isSelectedPlan
                        ? "border-primary"
                        : "border-transparent"
                    : quantity > 0
                        ? "border-primary"
                        : "border-transparent"
            }
        `}>
            {/* Discount */}
            {product.discount && (
                <div className="absolute left-1 top-1">
                    <span className="rounded-full bg-primary px-[6px] py-[2px] text-xs font-medium text-white">
                       Save {product.discount} %
                    </span>
                </div>
            )}

            {/* Image */}
            <Link to={`/products/${product.id}`} className="flex  h-40 w-40 items-center justify-center cursor-pointer hover:scale-105 transition-transform duration-200">
                <img
                    src={currentImage}
                    alt={product.name}
                    loading="lazy"
                    decoding="async"
                    width={160}
                    height={160}
                    className="h-full w-full object-contain"
                />
            </Link>

            {/* Content */}
            <div>
                {/* title */}
                <h3 className="text-base font-semibold text-text-primary">
                    {product.name}
                </h3>
                {/* description */}
                <p className="text-sm font-normal  py-1 text-text-secondary/90  ">
                    {product.description}
                    {" "}
                    <a href={product.learnMore} className="text-xs font-medium text-primary px-1 underline ">Learn More</a>
                </p>

                {/*   Variant Selector */}
                {product.variants.length > 0 && (
                    <ProductVariantSelector
                        variants={product.variants}
                        selectedVariant={selectedVariant}
                        onSelectVariant={setSelectedVariant}
                    />
                )}

                <div className="flex items-center justify-between gap-2">
                    { stepKey === "plans" ? (
                            <button
                                onClick={() => setPlan(product.id)}
                                className={`
                                    rounded-md px-4 py-2 text-sm font-medium transition

                                    ${
                                        isSelectedPlan
                                            ? "bg-primary text-white"
                                            : "border border-primary text-primary hover:bg-primary hover:text-white"
                                    }
                                `}
                            >
                                {isSelectedPlan ? "Selected" : "Choose Plan"}
                            </button>
                        )
                        : (
                            <>
                                {/*  QuantityStepper */}
                                <QuantityStepper
                                    quantity={quantity}
                                    onIncrease={handleIncreaseQuantity}
                                    onDecrease={handleDecreaseQuantity}
                                    buttonbg={buttonbg}
                                />
                            </>
                    )}
    
                    {/*   Price */}
                    <ProductPrice
                        price={product.price}
                        comparePrice={product.comparePrice}
                        discount={product.discount}
                    />
                </div>
            </div>

            
        </div>
    );
};

export default ProductCard;