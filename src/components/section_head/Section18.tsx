// src/components/section_head/Section18.tsx

import EmailAddress from "../EmailAddress";
import SocialLinks from "../SocialLinks";

const contacts = [
  "+212 601 058 129",
  "cenivxpert.mk96@outlook.com",
  "Marrakech, Maroc",
];

import { useSiteLanguage } from "../../hooks/useSiteLanguage";

export default function Section18() {
  const { locale } = useSiteLanguage();
  const english = locale === "en";
  return (
    <section className="relative w-full flex items-start justify-center overflow-hidden py-6">
      <div className="relative z-20 w-full container mx-auto px-4">
        <div className="row">
          <div className="col-12">
            <h2 className="mbr-section-title font-serif text-white text-4xl md:text-5xl font-bold mb-8 lg:mb-16 text-center">
              {english ? "Contact us" : "Contactez-Nous"}
            </h2>
          </div>
          <div className="col-12 flex flex-col items-center gap-3 lg:flex-row lg:items-start lg:gap-12">
            {/* Liste contacts */}
            <div className="col-12 md:col-lg-6 list-wrapper flex min-w-0 flex-col items-center lg:mb-9 lg:items-start">
              <ul className="list font-serif text-white text-base sm:text-lg lg:text-2xl text-center lg:text-left p-0 m-0 [overflow-wrap:anywhere]">
                {contacts.map((line, idx) => (
                  <li
                    className="item-wrap mb-2 last:mb-0 cursor-pointer opacity-70 hover:opacity-100 focus:opacity-100 transition"
                    tabIndex={0}
                    key={idx}
                  >
                    {line.includes("@") ? <EmailAddress address={line} /> : line}
                  </li>
                ))}
              </ul>
            </div>
            {/* Réseaux sociaux */}
            <div className="col-12 md:col-lg-6 social-wrapper flex justify-center lg:ml-auto lg:justify-end">
              <SocialLinks />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}