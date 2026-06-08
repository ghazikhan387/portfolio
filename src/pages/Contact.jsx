import { ContactForm } from '../components/ContactForm'

const contactInfo = [
  {
    label: 'Email',
    value: 'hello@ghazi.dev',
    href: 'mailto:hello@ghazi.dev',
    icon: 'mail',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/ghazi',
    href: 'https://linkedin.com/in/ghazi',
    icon: 'person',
  },
  {
    label: 'GitHub',
    value: 'github.com/ghazi',
    href: 'https://github.com/ghazi',
    icon: 'code',
  },
]

export function Contact() {
  return (
    <div className="container-main pt-24 pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <div>
          <h1 className="text-headline-lg text-on-surface mb-3">Let's connect.</h1>
          <p className="text-body-lg text-on-surface-variant mb-8">
            I'm currently open to freelance projects and full-time opportunities.
            Whether you have a question or just want to say hi, I'll get back to you!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactInfo.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-start gap-3 p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/50 hover:shadow-sm transition-shadow"
              >
                <span className="material-symbols-outlined text-primary mt-0.5">{item.icon}</span>
                <div>
                  <p className="text-caption text-on-surface-variant uppercase tracking-wider">{item.label}</p>
                  <p className="text-body-md text-on-surface">{item.value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div>
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
