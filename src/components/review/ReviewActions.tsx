export interface ReviewActionsProps {
    onCheckout: () => void;
    onSaveBundle: () => void;
}

const ReviewActions = ({ onCheckout, onSaveBundle }: ReviewActionsProps) => {
    return (
        <>
            <button 
                type="button"
                aria-label="checkout"
                onClick={onCheckout} 
                className="w-full rounded-lg bg-primary py-3 mt-0 text-white font-semibold hover:opacity-90 transition cursor-pointer"
            >
                Checkout
            </button>
            
            <button 
                type="button"
                aria-label="save my system for later"
                onClick={onSaveBundle}
                className="mt-3 w-full text-center text-sm text-text-secondary underline cursor-pointer"
            >
                Save my system for later
            </button>
        </>
    );
};

export default ReviewActions;
