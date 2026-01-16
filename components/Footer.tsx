import { WheatIcon } from "./common";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "News", href: "/news" },
  { label: "Events", href: "/events" },
  { label: "Directory", href: "/directory" },
];

const quickLinks = [
  { label: "Emergency Contacts", href: "/directory#emergency" },
  { label: "Weather & Mandi Rates", href: "#weather" },
  { label: "Panchayat Notices", href: "#notices" },
  { label: "Contact Us", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="py-16 px-6 bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                <WheatIcon className="w-5 h-5" />
              </div>
              <span className="text-2xl font-bold">Kalirawan</span>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              Connecting our village community through technology. Stay informed, stay connected.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Pages</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full group-hover:bg-white transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full group-hover:bg-white transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2026 Kalirawan Digital Village
            </p>
            <p className="text-gray-400 text-sm text-center md:text-right">
              Empowering the community through technology.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
