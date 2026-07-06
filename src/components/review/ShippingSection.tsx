import { Summary } from "@/types/bundle";

export interface ShippingSectionProps {
    summary?: Summary;
    shippingPrice: number;
    shippingDiscount: number;
    finalShipping: number;
}

const ShippingSection = ({
    summary,
    shippingPrice,
    shippingDiscount,
    finalShipping,
}: ShippingSectionProps) => {
    return (
        <div className="border-b border-gray-200 py-4">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-white rounded-md p-1">
                        <img 
                            src={summary?.shipping.image} 
                            alt="shipping-img" 
                            className="w-full h-full" 
                            loading="lazy"
                            decoding="async"
                        />
                    </div>
                    <p className="font-medium">{summary?.shipping.title}</p>
                </div>

                <div className="text-right">
                    {shippingDiscount > 0 && (
                        <p className="text-xs text-text-secondary line-through">
                            ${shippingPrice.toFixed(2)}
                        </p>
                    )}

                    <p className="text-primary font-semibold">
                        {finalShipping === 0
                            ? "FREE"
                            : `$${finalShipping.toFixed(2)}`}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ShippingSection;
