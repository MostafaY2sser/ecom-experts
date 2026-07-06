
type Props = {
    price: number;
    comparePrice: number | null;
    discount: number | null;
};


export function ProductPrice({ price, comparePrice, discount }: Props) {
    return (
        <div className="flex flex-col items-center">
            {comparePrice && (
                <p className="text-sm text-danger line-through">
                    ${comparePrice}
                </p>
            )}
            <p className="text-base text-text-secondary">
                { discount == 100 ? <span className="text-primary">FREE</span>  :  price  }
            </p>
        </div>

    );

}