import SubscribeForm from "./SubscribeForm";

const SubscribeSection = () => {
  return (
    <section className="text-white py-12 px-4 sm:px-6 my-10">
      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-12">
        <div>
          <h2 className="text-2xl sm:text-4xl font-bold mb-2">Lorem Ipsum</h2>
          <p className="text-sm sm:text-base text-gray-300">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>

        <div className="bg-white/30 rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5 sm:gap-6">
          <div className="w-full lg:w-1/2">
            <h3 className="text-lg sm:text-xl font-semibold mb-1">Stay in the loop</h3>
            <p className="text-sm text-gray-300">
              Subscribe to receive the latest news and updates about TDA.
              <br className="hidden sm:block" /> We promise not to spam you!
            </p>
          </div>
          <SubscribeForm />
        </div>
      </div>
    </section>
  );
};

export default SubscribeSection;
