import SatisfactionBadge from "@/assets/images/Satisfaction-Badge.png";

export interface OrderSummaryProps {
    financingTitle?: string;
    oldTotal: number;
    finalTotal: number;
    totalSavings: number;
}

const OrderSummary = ({
    financingTitle,
    oldTotal,
    finalTotal,
    totalSavings,
}: OrderSummaryProps) => {
    return (
        <>
            <div className="flex items-center justify-between pt-3">
                {/* Guarantee */}
                <div className="w-20 h-20">
                    <img 
                        src={SatisfactionBadge} 
                        alt="Satisfaction-Badge" 
                        className="w-full h-full" 
                        loading="lazy"
                        decoding="async"    
                    />
                </div>

                <div className="flex flex-col items-end text-end">
                    {/* Financing */}
                    {financingTitle && (
                        <p className="font-medium text-xs text-white bg-primary rounded-md mb-2 w-fit px-2 py-1">
                            {financingTitle}
                        </p>
                    )}
                    {/* total savings */}
                    <div className="flex items-center gap-3">
                        <p className="text-lg text-text-secondary/50 font-semibold line-through">
                            ${oldTotal.toFixed(2)}
                        </p>

                        <p className="text-3xl font-bold text-primary">
                            ${finalTotal.toFixed(2)}
                        </p>
                    </div>
                </div>
            </div>

            {/* Savings Message */}
            <p className="text-success text-sm text-center pt-4">
                Congrats! You’re saving ${totalSavings.toFixed(2)} on your security bundle!
            </p>
        </>
    );
};

export default OrderSummary;
