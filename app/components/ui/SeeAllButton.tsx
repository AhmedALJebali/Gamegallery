const SeeAllButton = ({ className = "" }: { className?: string }) => {
  return (
    <button className={`bg-black/20 px-6 rounded-lg hover:bg-black/40 cursor-pointer ${className}`}>SEE ALL</button>
  );
};

export default SeeAllButton;
