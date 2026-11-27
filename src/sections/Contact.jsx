import { ContactForm } from '../components/ContactForm';

export default function Contact() {
  return (
    <>
      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex items-center space-x-4 mb-8">
          <img src="https://img.icons8.com/ios-glyphs/60/new-post.png" alt="email" width="28" height="28"/>
          <p className="font-medium text-blue-600">englishidioms.site@gmail.com</p>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
