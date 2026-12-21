const SubscribeForm = () => {
  return (
    <form className="flex flex-col sm:flex-row w-full gap-0">
      <input
        type="email"
        placeholder="Enter email address"
        aria-label="Email address"
        className="flex-1 py-2 px-3 sm:px-4 rounded-t-md sm:rounded-l-md sm:rounded-r-none outline-none text-black bg-white text-sm"
      />
      <button
        type="submit"
        className="bg-amber-500 hover:bg-amber-600 text-white font-medium px-4 py-2 rounded-b-md sm:rounded-r-md sm:rounded-l-none text-sm"
      >
        Continue
      </button>
    </form>
  );
};

export default SubscribeForm;
