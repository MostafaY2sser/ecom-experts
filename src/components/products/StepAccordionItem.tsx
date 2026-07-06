import { Product } from "@/types/product";
import ProductCard from "./ProductCard";
import arrowIcon from "@/assets/icons/arrow.svg";
import { Step } from "@/types/product";
import ProductCardSkeleton from "./ProductCardSkeleton";

type Props = {
    step: Step;
    products: Product[];
    isOpen: boolean;
    onToggle: () => void;
    isLoading: boolean;
    nextStepTitle?: string;
    onNext?: () => void;
};

const StepAccordionItem = ({ step , products, isOpen , onToggle, nextStepTitle, onNext, isLoading }: Props) => {

    return (
        <div className={`overflow-hidden rounded-lg ${isOpen ? 'bg-secondary ' : 'bg-white'} p-4 `}>

            <h2  className="text-xs font-semibold uppercase tracking-widest text-text-secondary border-b border-b-text-secondary/50 pb-2">
                STEP {step.id} OF 4
            </h2>

            <button 
                onClick={onToggle}
                className={`flex w-full items-center justify-between py-4 ${isOpen ? "" : "border-b border-b-text-secondary/50"}`}
            >
                <div className="flex items-center gap-2">
                    <img 
                        src={step.icon} 
                        alt={step.title}
                        className="w-6 md:w-8 h-6 md:h-8 object-contain"
                    />
                    <h3 className="text-base md:text-2xl font-semibold ">
                        {step.title}
                    </h3>
                </div>
                <div className="flex items-center gap-3 text-sm text-primary font-medium">
                    <span className="">
                        {step.selectedCount === 0 ? "No Item Selected" : `${step.selectedCount} Selected`}
                    </span>

                    <img 
                        src={arrowIcon} 
                        alt="arrow"
                        className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                </div>
            </button>


            <div
                className={`grid transition-all duration-500 ease-in-out 
                    ${ isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}
                `}
            >
                <div className="overflow-hidden">
                    <div className="grid gap-4 pt-4 md:grid-cols-2">
                        {isLoading
                            ? Array.from({ length: 4 }).map((_, index) => (
                                <ProductCardSkeleton key={index} />
                            ))
                            : products.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    stepKey={step.key}
                                />
                            ))}
                    </div>
                    {nextStepTitle && (
                        <div className="mt-6 flex justify-center">
                            <button
                                onClick={onNext}
                                className="rounded-md text-primary px-4 py-2 border border-primary text-lg font-semibold"
                            >
                                Next: {nextStepTitle}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StepAccordionItem;