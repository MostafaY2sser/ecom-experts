const ProductCardSkeleton = () => {
    return (
        <div className="animate-pulse rounded-lg border-2 border-gray-200 bg-white p-3">
            <div className="flex items-center gap-4">
                {/* Image */}
                <div className="h-40 w-40 rounded-md bg-gray-200" />

                {/* Content */}
                <div className="flex flex-1 flex-col">
                    <div className="mb-3 h-5 w-40 rounded bg-gray-200" />

                    <div className="mb-2 h-4 w-full rounded bg-gray-200" />
                    <div className="mb-4 h-4 w-3/4 rounded bg-gray-200" />

                    {/* Variants */}
                    <div className="mb-4 flex gap-2">
                        <div className="h-8 w-16 rounded bg-gray-200" />
                        <div className="h-8 w-16 rounded bg-gray-200" />
                    </div>

                    <div className="flex items-center justify-between">
                        {/* Quantity */}
                        <div className="h-10 w-28 rounded bg-gray-200" />

                        {/* Price */}
                        <div className="flex flex-col items-end gap-2">
                            <div className="h-3 w-12 rounded bg-gray-200" />
                            <div className="h-5 w-16 rounded bg-gray-200" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCardSkeleton;