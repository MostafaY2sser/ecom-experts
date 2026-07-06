import { useParams, Link } from "react-router-dom";
import { useProduct } from "@/hooks/useProduct";
import { useBundleStore } from "@/store/useBundleStore";
import ProductVariantSelector from "@/components/products/ProductVariantSelector";
import { QuantityStepper } from "@/components/products/QuantityStepper";
import { useEffect, useState, useMemo, useCallback } from "react";
import { ArrowLeft, ShieldCheck, Truck, RotateCcw, Sparkles } from "lucide-react";
import PageLoader from "@/pages/PageLoader";

const stepTitles: Record<string, string> = {
    cameras: "Cameras",
    sensors: "Sensors",
    accessories: "Accessories",
    plans: "Plan",
};

const ProductDetails = () => {
    const { id } = useParams<{ id: string }>();
    const { data: product, isLoading } = useProduct(id);

    const [selectedVariant, setSelectedVariant] = useState<string>("");

    // Set first variant as selected on load
    useEffect(() => {
        if (product && product.variants.length > 0 && !selectedVariant) {
            setSelectedVariant(product.variants[0].id);
        }
    }, [product, selectedVariant]);

    // get store state and actions
    const items = useBundleStore((state) => state.items);
    const selectedPlanId = useBundleStore((state) => state.selectedPlanId);
    const setQuantity = useBundleStore((state) => state.setQuantity);
    const setPlan = useBundleStore((state) => state.setPlan);

    // get current quantity for this variant
    const quantity = useMemo(() => {
        if (!product) return 0;
        return (
            items.find(
                (item) =>
                    item.productId === product.id &&
                    item.variantId === selectedVariant
            )?.quantity ?? 0
        );
    }, [items, product, selectedVariant]);

    // increase quantity
    const handleIncreaseQuantity = useCallback(() => {
        if (!product) return;
        setQuantity(product.id, selectedVariant, quantity + 1);
    }, [setQuantity, product, selectedVariant, quantity]);

    // decrease quantity
    const handleDecreaseQuantity = useCallback(() => {
        if (!product) return;
        if (quantity > 0) {
            setQuantity(product.id, selectedVariant, quantity - 1);
        }
    }, [setQuantity, product, selectedVariant, quantity]);

    // check if the plan is selected
    const isSelectedPlan = useMemo(() => {
        if (!product) return false;
        return product.step === "plans" && selectedPlanId === product.id;
    }, [product, selectedPlanId]);

    // current selected variant object
    const currentVariant = useMemo(() => {
        if (!product) return undefined;
        return product.variants.find((v) => v.id === selectedVariant);
    }, [product, selectedVariant]);

    // image to display
    const currentImage = useMemo(() => {
        if (!product) return "";
        return currentVariant?.image ?? product.image;
    }, [product, currentVariant]);

    if (isLoading) {
        return <PageLoader />;
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8 max-w-md w-full text-center">
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">Product Not Found</h2>
                    <p className="text-slate-500 mb-6">The product you are looking for does not exist or has been removed.</p>
                    <Link
                        to="/products"
                        className="inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold py-3 px-6 rounded-lg w-full hover:opacity-95 transition-opacity"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to Builder
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-slate-50/50 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Back to Builder */}
                <Link
                    to="/products"
                    className="inline-flex items-center gap-2 text-text-secondary hover:text-primary transition-colors mb-6 font-medium text-sm"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Builder
                </Link>

                {/* Product Layout Card */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-100 items-start">
                    
                    {/* Left Column: Visual Gallery */}
                    <div className="flex flex-col">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary mb-4 w-fit uppercase tracking-wider">
                            <Sparkles className="w-3.5 h-3.5" />
                            {stepTitles[product.step] || product.step}
                        </span>

                        <div className="aspect-square bg-slate-50 rounded-xl flex items-center justify-center p-6 border border-slate-100 hover:shadow-md transition-all duration-300">
                            <img
                                src={currentImage}
                                alt={product.name}
                                className="max-h-[350px] object-contain hover:scale-105 transition-transform duration-300"
                                loading="lazy"
                                decoding="async"
                            />
                        </div>

                        {/* Thumbnails */}
                        {product.variants.length > 0 && (
                            <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
                                <button
                                    onClick={() => setSelectedVariant("")}
                                    className={`w-16 h-16 rounded-md p-1 border-2 bg-white transition-all flex items-center justify-center overflow-hidden ${
                                        selectedVariant === "" ? "border-primary" : "border-slate-200"
                                    }`}
                                >
                                    <img src={product.image} className="w-full h-full object-contain" alt="main" />
                                </button>
                                {product.variants.map((v) => (
                                    <button
                                        key={v.id}
                                        onClick={() => setSelectedVariant(v.id)}
                                        className={`w-16 h-16 rounded-md p-1 border-2 bg-white transition-all flex items-center justify-center overflow-hidden ${
                                            selectedVariant === v.id ? "border-primary" : "border-slate-200"
                                        }`}
                                    >
                                        <img src={v.image} className="w-full h-full object-contain" alt={v.label} />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right Column: Information & Configuration */}
                    <div className="flex flex-col justify-between h-full">
                        <div>
                            <h1 className="text-3xl font-bold text-text-primary leading-tight mb-2">
                                {product.name}
                            </h1>
                            <p className="text-sm font-medium text-text-secondary/70 mb-6">
                                Category: <span className="capitalize">{stepTitles[product.step] || product.step}</span>
                            </p>

                            {/* Price Block */}
                            <div className="flex items-baseline gap-3 my-6 pb-6 border-b border-slate-100">
                                <span className="text-4xl font-extrabold text-primary">
                                    {product.discount === 100 ? (
                                        "FREE"
                                    ) : (
                                        `$${product.price.toFixed(2)}`
                                    )}
                                </span>
                                {product.comparePrice && (
                                    <span className="text-xl text-slate-400 line-through">
                                        ${product.comparePrice.toFixed(2)}
                                    </span>
                                )}
                                {product.discount && product.discount !== 100 && (
                                    <span className="bg-emerald-500/10 text-emerald-600 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                                        Save {product.discount}%
                                    </span>
                                )}
                            </div>

                            {/* Description Block */}
                            <div className="mb-6">
                                <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">Description</h3>
                                <p className="text-slate-600 text-base leading-relaxed">{product.description}</p>
                                {product.learnMore && (
                                    <a 
                                        href={product.learnMore} 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="inline-flex items-center text-sm font-semibold text-primary underline mt-2 hover:text-opacity-80"
                                    >
                                        Read documentation / User Guide
                                    </a>
                                )}
                            </div>

                            {/* Variant Selector Block */}
                            {product.variants.length > 0 && (
                                <div className="mb-8">
                                    <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">Available Options</h3>
                                    <ProductVariantSelector
                                        variants={product.variants}
                                        selectedVariant={selectedVariant}
                                        onSelectVariant={setSelectedVariant}
                                    />
                                </div>
                            )}
                        </div>

                        <div>
                            {/* Action Config Box */}
                            <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 mb-8">
                                <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">Add to Security System</h3>
                                
                                {product.step === "plans" ? (
                                    <div className="flex flex-col gap-3">
                                        <button
                                            onClick={() => setPlan(product.id)}
                                            className={`w-full py-3.5 px-6 rounded-lg font-semibold text-center transition-all ${
                                                isSelectedPlan
                                                    ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md cursor-pointer"
                                                    : "bg-primary text-white shadow-md hover:bg-opacity-90 hover:shadow-lg cursor-pointer"
                                            }`}
                                        >
                                            {isSelectedPlan ? "✓ Plan Selected" : "Choose this Plan"}
                                        </button>
                                        <p className="text-[11px] text-text-secondary text-center">
                                            Selecting this plan replaces your previously chosen plan in the system.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-between gap-4">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-semibold text-text-primary">System Quantity</span>
                                            <span className="text-xs text-text-secondary">Add or remove from bundle</span>
                                        </div>
                                        
                                        <div className="flex items-center gap-4 bg-white border border-slate-200 rounded-lg p-2 px-3 shadow-sm">
                                            <QuantityStepper
                                                quantity={quantity}
                                                onIncrease={handleIncreaseQuantity}
                                                onDecrease={handleDecreaseQuantity}
                                                buttonbg="[#F0F4F7]"
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Trust Props */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-100">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-slate-50 rounded-lg text-primary">
                                        <ShieldCheck className="w-5 h-5" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs font-bold text-text-primary">2-Year Warranty</span>
                                        <span className="text-[10px] text-text-secondary">Fully guaranteed</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-slate-50 rounded-lg text-primary">
                                        <Truck className="w-5 h-5" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs font-bold text-text-primary">Free Shipping</span>
                                        <span className="text-[10px] text-text-secondary">Fast delivery</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-slate-50 rounded-lg text-primary">
                                        <RotateCcw className="w-5 h-5" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs font-bold text-text-primary">30-Day Returns</span>
                                        <span className="text-[10px] text-text-secondary">Hassle-free process</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </main>
    );
};

export default ProductDetails;