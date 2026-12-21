import FormField from "./FormField";

const ContactForm = () => {
  return (
    <section className=" bg-[#120A05] text-white px-4 py-20 relative overflow-hidden">
      <div className="text-center mb-12 z-10 relative">
        <h2 className="text-3xl sm:text-4xl font-semibold mb-2">Say hello</h2>
        <p className="text-gray-300 text-sm sm:text-base">Lorem Ipsum is simply dummy text of the printing.</p>
      </div>

      <form className="max-w-4xl mx-auto space-y-6 z-10 relative">
        <div className="flex flex-col sm:flex-row gap-4">
          <FormField name="firstName" placeholder="First Name" className="flex-1" />
          <FormField name="lastName" placeholder="Last Name" className="flex-1" />
        </div>
        <FormField name="email" type="email" placeholder="Email Address" className="w-full" />
        <FormField name="message" placeholder="Message" multiline className="w-full" />

        <div className="text-right">
          <button
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-6 rounded-md transition duration-200 text-lg"
          >
            Get in touch
          </button>
        </div>
      </form>
    </section>
  );
};

export default ContactForm;
