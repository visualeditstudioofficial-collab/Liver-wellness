import { Phone, Mail, Globe, MapPin, MessageCircle } from "lucide-react";
import { ContactDetails } from "@/lib/types";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { buildWhatsAppLink, buildCallLink } from "@/lib/utils";

interface ContactProps {
  contactDetails: ContactDetails;
  manufacturer: { name: string; address: string };
  marketer: { name: string; address: string };
  productName: string;
}

export default function Contact({
  contactDetails,
  manufacturer,
  marketer,
  productName,
}: ContactProps) {
  const whatsappLink = buildWhatsAppLink(
    contactDetails.phone,
    `Hi! I want to enquire about ${productName}.`
  );

  const contactItems = [
    {
      icon: Phone,
      label: "Phone / Call",
      value: contactDetails.phone_display,
      href: buildCallLink(contactDetails.phone),
      color: "bg-forest-600",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: contactDetails.phone_display,
      href: whatsappLink,
      color: "bg-green-500",
      external: true,
    },
    {
      icon: Mail,
      label: "Email",
      value: contactDetails.email,
      href: `mailto:${contactDetails.email}`,
      color: "bg-gold-500",
    },
    {
      icon: Globe,
      label: "Website",
      value: contactDetails.website.replace("https://", ""),
      href: contactDetails.website,
      color: "bg-forest-500",
      external: true,
    },
  ];

  return (
    <SectionWrapper
      id="contact"
      className="py-20 md:py-28 bg-cream-100 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-80 h-80 bg-forest-100/60 rounded-full blur-3xl pointer-events-none" />

      <SectionHeading
        label="Get In Touch"
        title="Contact Us"
        subtitle="Have questions or want to order? Reach us through any of these channels."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {/* Contact Channels */}
        <div className="space-y-4">
          {contactItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="group flex items-center gap-4 bg-white border border-forest-100 hover:border-forest-300 rounded-2xl px-5 py-4 transition-all duration-300 hover:shadow-md hover:shadow-forest-100 hover:-translate-y-0.5"
            >
              <div className={`w-11 h-11 ${item.color} rounded-xl flex items-center justify-center shrink-0 shadow-sm`}>
                <item.icon size={18} className="text-white" />
              </div>
              <div>
                <p className="text-xs text-forest-500 font-medium">{item.label}</p>
                <p className="text-forest-900 font-semibold text-sm">{item.value}</p>
              </div>
              <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                <Globe size={14} className="text-forest-400 rotate-45" />
              </div>
            </a>
          ))}
        </div>

        {/* Company Info */}
        <div className="space-y-4">
          <div className="bg-white border border-forest-100 rounded-2xl p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-9 h-9 bg-forest-100 rounded-lg flex items-center justify-center shrink-0">
                <MapPin size={16} className="text-forest-600" />
              </div>
              <div>
                <p className="text-xs text-forest-500 font-medium uppercase tracking-wider mb-0.5">
                  Manufactured by
                </p>
                <p className="font-semibold text-forest-900">{manufacturer.name}</p>
                <p className="text-forest-600 text-sm mt-0.5">{manufacturer.address}</p>
              </div>
            </div>
            <div className="h-px bg-forest-50 my-4" />
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 bg-forest-100 rounded-lg flex items-center justify-center shrink-0">
                <MapPin size={16} className="text-forest-600" />
              </div>
              <div>
                <p className="text-xs text-forest-500 font-medium uppercase tracking-wider mb-0.5">
                  Marketed by
                </p>
                <p className="font-semibold text-forest-900">{marketer.name}</p>
                <p className="text-forest-600 text-sm mt-0.5">{marketer.address}</p>
              </div>
            </div>
          </div>

          {/* Quick WhatsApp CTA */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-2xl px-6 py-4 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] w-full"
          >
            <MessageCircle size={20} />
            Chat with us on WhatsApp
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}
