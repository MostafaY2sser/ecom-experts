import StepAccordionItem from "./StepAccordionItem";
import { useProducts } from "@/hooks/useProducts";
import { useMemo, useState } from "react";
import { useBundleStore } from "@/store/useBundleStore";
import {steps} from "@/data/steps";


const StepAccordion = () => {

    const { data: products = [], isLoading } = useProducts();
    const [activeStep , setActiveStep ] = useState("cameras")
    const { items, selectedPlanId } = useBundleStore();

    // get selected items count for each step :---
    const getSelectedCount = useMemo ( () => {
        return  (stepKey: string) => {
        if (stepKey === "plans") {
            return selectedPlanId ? 1 : 0;
        }

        return items.filter((item) => {
            const product = products.find((p) => p.id === item.productId);

            return product?.step === stepKey;
        }).length;
    }},[products , items]);


    return (
        <div className="space-y-4">
            {steps.map((step, index) => {
                const nextStep = steps[index + 1];

                return (
                    <StepAccordionItem
                        key={step.id}
                        step={{
                            ...step,
                            selectedCount: getSelectedCount(step.key),
                        }}
                        isOpen={activeStep === step.key}
                        onToggle={() =>
                            setActiveStep(activeStep === step.key ? "" : step.key)
                        }
                        products={products.filter(
                            (product) => product.step === step.key
                        )}
                        isLoading={isLoading}
                        nextStepTitle={nextStep?.title}
                        onNext={() => {
                            if (nextStep) {
                                setActiveStep(nextStep.key);
                            }
                        }}
                    />
                );
            })}
        </div>
    );
};

export default StepAccordion;