import { Leaf, Globe, Mail, Phone } from "lucide-react";
import { ProductData } from "@/lib/types";
import { buildWhatsAppLink, buildCallLink } from "@/lib/utils";

interface FooterProps {
  data: Pick<
    ProductData,
    | "product_name"
    | "manufacturer"
    | "marketer"
    | "contact_details"
    | "license"
    | "batch_details"
    | "category"
    | "nav_links"
  >;
}

export default function Footer({ data }: FooterProps) {
  const { product_name, manufacturer, marketer, contact_details, license, batch_details, nav_links } = data;

  return (
    <footer className="bg-forest-950 text-green-100 relative overflow-hidden">
      {/* Decorative top border */}
      <div className="h-1 w-full bg-gradient-to-r from-forest-700 via-gold-500 to-forest-700" />

      {/* Background texture */}
      <div className="absolute inset-0 opacity-5 bg-leaf-pattern" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-forest-600 rounded-full flex items-center justify-center">
                <Leaf size={18} className="text-white" />
              </div>
              <span className="font-display text-2xl font-semibold text-white">
                {product_name}
              </span>
            </div>
            <p className="text-sm text-green-300 leading-relaxed">
              Advanced Ayurvedic liver support for detox, repair, and protection.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href={buildWhatsAppLink(contact_details.phone)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-green-700/30 hover:bg-green-600/50 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <Phone size={15} className="text-green-300" />
              </a>
              <a
                href={`mailto:${contact_details.email}`}
                className="w-9 h-9 rounded-full bg-green-700/30 hover:bg-green-600/50 flex items-center justify-center transition-colors"
                aria-label="Email"
              >
                <Mail size={15} className="text-green-300" />
              </a>
              <a
                href={contact_details.website}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-green-700/30 hover:bg-green-600/50 flex items-center justify-center transition-colors"
                aria-label="Website"
              >
                <Globe size={15} className="text-green-300" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {nav_links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-green-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Manufacturer & Marketer */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">
              Company
            </h4>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-gold-400 uppercase tracking-wider font-semibold mb-1">
                  Manufactured by
                </p>
                <p className="text-sm text-white font-medium">{manufacturer.name}</p>
                <p className="text-xs text-green-400 mt-0.5">{manufacturer.address}</p>
              </div>
              <div>
                <p className="text-xs text-gold-400 uppercase tracking-wider font-semibold mb-1">
                  Marketed by
                </p>
                <p className="text-sm text-white font-medium">{marketer.name}</p>
                <p className="text-xs text-green-400 mt-0.5">{marketer.address}</p>
              </div>
            </div>
          </div>

          {/* Contact & Licenses */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">
              Contact & Licenses
            </h4>
            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${contact_details.email}`}
                className="flex items-center gap-2 text-green-300 hover:text-white transition-colors"
              >
                <Mail size={13} />
                {contact_details.email}
              </a>
              <a
                href={buildCallLink(contact_details.phone)}
                className="flex items-center gap-2 text-green-300 hover:text-white transition-colors"
              >
                <Phone size={13} />
                {contact_details.phone_display}
              </a>
              <a
                href={contact_details.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-green-300 hover:text-white transition-colors"
              >
                <Globe size={13} />
                {contact_details.website.replace("https://", "")}
              </a>
            </div>
            <div className="mt-4 pt-4 border-t border-forest-800 space-y-1 text-xs text-green-500">
              <p>Mfg. License: {license.manufacturing_license}</p>
              <p>FSSAI: {license.fssai_license_number}</p>
              <p>Batch: {batch_details.batch_number}</p>
              <p>Exp: {batch_details.expiry_date}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-forest-800/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-green-600">
          <p>
            © {new Date().getFullYear()} {marketer.name}. All rights reserved.
          </p>
          <p className="text-green-500">
            Ayurvedic product — Results may vary. Consult physician before use.
          </p>
        </div>
      </div>
    </footer>
  );
}
