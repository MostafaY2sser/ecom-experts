import { Product } from "@/types/product";

export interface SelectedPlanProps {
    selectedPlan?: Product;
}

const SelectedPlan = ({ selectedPlan }: SelectedPlanProps) => {
    if (!selectedPlan) return null;

    return (
        <div className="border-b border-gray-200 pb-4 mb-4">
            <h3 className="text-sm text-text-secondary/40 uppercase mb-1">
                Plan
            </h3>

            <div className="flex items-center gap-2 justify-between">
                <div className="w-10 h-10 bg-white rounded-md overflow-hidden">
                    <img 
                        src={selectedPlan.image} 
                        alt={selectedPlan.name}
                        loading="lazy"
                        decoding="async" 
                    />
                </div>
                <div className="flex-1 ">
                    <p className="font-medium">{selectedPlan.name}</p>
                    <p className="text-sm text-gray-500">
                        {selectedPlan.description}
                    </p>
                </div>

                <div className="text-right">
                    {selectedPlan.comparePrice && (
                        <p className="text-xs text-text-secondary line-through">
                            ${selectedPlan.comparePrice.toFixed(2)}
                        </p>
                    )}

                    <p className="font-medium">
                        ${selectedPlan.price.toFixed(2)}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SelectedPlan;
