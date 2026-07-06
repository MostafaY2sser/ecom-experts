// Beautiful Loading Spinner Component for Suspense
const PageLoader: React.FC = () => {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white">


      {/* Glass Card */}
      <div className="relative flex flex-col items-center gap-6 ">
        
      <div className="relative h-16 w-16">

          <span className="absolute inset-0 rounded-full border-[4px] border-secondary border-t-primary animate-spin" />


          <div className="absolute inset-5 rounded-full bg-primary" />

        </div>
        <div className="text-center">
          <h3 className="text-lg font-semibold text-primary">
            Loading
          </h3>

          <p className="mt-1 text-sm text-primary/80 animate-pulse">
            Please wait...
          </p>
        </div>

      </div>
    </div>
  );
};

export default PageLoader;