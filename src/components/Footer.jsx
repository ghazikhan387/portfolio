const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/ghazi', icon: 'code' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/ghazi', icon: 'person' },
  { label: 'Twitter', href: 'https://twitter.com/ghazi', icon: 'chat' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-outline-variant/50 mt-section">
      <div className="container-main py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-caption text-on-surface-variant hover:text-on-surface transition-colors"
              aria-label={link.label}
            >
              <span className="material-symbols-outlined text-[16px]">{link.icon}</span>
              {link.label}
            </a>
          ))}
        </div>

        <p className="text-caption text-on-surface-variant">
          &copy; {year} Ghazi. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
