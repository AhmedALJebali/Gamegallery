import ContactDetails from "./_components/ContactDetails";
import ContactForm from "./_components/ContactForm";
import WorldMap from "./_components/WorldMap";

export const metadata = { title: "Contact Us | GameGallery" };

export default function ContactPage() {
  return (
    <main>
      <section className="relative w-[95%] max-w-7xl mx-auto bg-cover bg-center">
        <WorldMap />
        <ContactDetails />
      </section>
      <ContactForm />
    </main>
  );
}
