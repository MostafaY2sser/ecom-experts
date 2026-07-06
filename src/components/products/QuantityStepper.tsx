type Props = {
    quantity:number;
    onIncrease:()=>void;
    onDecrease:()=>void;
    buttonbg:string;
};

export function QuantityStepper({
    quantity,
    onIncrease,
    onDecrease,
    buttonbg,
}:Props){
    
    console.log(buttonbg)

    return(
        <div className="flex items-center gap-2 ">

            <button
                onClick={onDecrease}
                disabled={quantity===0}
                aria-label="Decrease quantity"
                className={`text-lg w-[20px] h-[20px] flex items-center justify-center rounded-md  font-bold
                    ${quantity === 0 ? "cursor-not-allowed bg-transparent text-[#CED6DE] border-[2px] border-[#E6EBF0]" : `cursor-pointer ${buttonbg} text-[#525963]`} `} 
            >
                -
            </button>

            <span className="text-base  text-center ">
                {quantity}
            </span>

            <button
                aria-label="Increase quantity"
                onClick={onIncrease}
                className={`text-lg w-[20px] h-[20px] flex items-center justify-center rounded-md ${buttonbg} `} 
            >
                +
            </button>

        </div>
    )
}