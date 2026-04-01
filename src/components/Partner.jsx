const Partner = () => {
  return (
    <div className="w-full bg-lime-400 py-12 rounded-t-2xl relative bottom-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Text */}
        <p className="text-black font-medium">
          Trusted by leading company
        </p>

        {/* Logos */}
        <div className="flex flex-wrap items-center justify-center gap-10 text-black font-semibold">
          <span className="flex items-center gap-2">
            ✺ FocalPoint
          </span>

          <span className="flex items-center gap-2">
            ◼ Command+R
          </span>

          <span className="flex items-center gap-2">
            ⬢ GlobalBank
          </span>

          <span className="flex items-center gap-2">
            ≋ Alt+Shift
          </span>

          <span className="flex items-center gap-2">
            ≈ Luminous
          </span>
        </div>

      </div>
    </div>
  );
};

export default Partner;