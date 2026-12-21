const arrowClass =
  "cursor-pointer p-2 hover:bg-amber-600 hover:text-white hover:border-amber-600 text-amber-600 border-2 rounded-full transition";

const Arrow = ({ path }: { path: string }) => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d={path} />
  </svg>
);

const SliderControls = () => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center mt-8 gap-4 max-w-5xl mx-auto">
      <div className="swiper-pagination-left flex justify-center sm:justify-start gap-3 flex-wrap" />
      <div className="flex gap-4">
        <button type="button" aria-label="Previous review" className={`custom-prev ${arrowClass}`}>
          <Arrow path="M15 19l-7-7 7-7" />
        </button>
        <button type="button" aria-label="Next review" className={`custom-next ${arrowClass}`}>
          <Arrow path="M9 5l7 7-7 7" />
        </button>
      </div>
    </div>
  );
};

export default SliderControls;
