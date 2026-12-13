import ContactForm from '../components/ContactForm';

const contactInfo = [
  {
    label: 'Email',
    value: 'englishidioms.site@gmail.com',
    href: 'mailto:englishidioms.site@gmail.com',
    icon: 'https://img.icons8.com/ios-glyphs/60/new-post.png',
    wrapper: 'bg-info/15 border border-info/25',
  },
  {
    label: 'Telegram',
    value: '@EnglishIdiomsAdmin',
    href: 'https://t.me/EnglishIdiomsAdmin',
    icon: 'https://img.icons8.com/ios-glyphs/60/telegram-app.png',
    wrapper: 'bg-info/15 border border-info/25',
  },
  {
    label: 'Instagram',
    value: '@english_idioms',
    href: 'https://instagram.com/english_idioms',
    icon: 'https://img.icons8.com/ios-glyphs/60/instagram-new.png',
    wrapper: 'bg-pink-500/15 border border-pink-400/25',
  },
];

export default function ContactPage() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-ink mb-2 text-center tracking-tight">
          📩 Contact Us
        </h2>
        <p className="text-ink-muted text-center mb-10">
          Have a question or suggestion? Send us a message or reach out on social media.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-5">
            {contactInfo.map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div
                  className={`w-10 h-10 flex-shrink-0 rounded-lg flex items-center justify-center ${item.wrapper}`}
                >
                  <img width="24" height="24" src={item.icon} alt="" className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold text-ink">{item.label}</p>
                  <p className="text-ink-muted text-sm">
                    <a
                      href={item.href}
                      className="text-accent hover:text-accent-strong transition-colors"
                    >
                      {item.value}
                    </a>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
