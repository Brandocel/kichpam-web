"use client";

import Image from "next/image";
import Link from "next/link";

const FOOTER = {
  about: [
    { label: "About us", href: "/about" },
    { label: "Features", href: "/features" },
    { label: "News & Blogs", href: "/blog" },
  ],
  contact: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Twitter", href: "https://twitter.com" },
    { label: "Facebook", href: "https://facebook.com" },
  ],
  support: [
    { label: "FAQs", href: "/faqs" },
    { label: "Support Centre", href: "/support" },
    { label: "Feedback", href: "/feedback" },
  ],
};

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div className="min-w-[160px]">
      <h4 className="font-poppins text-white font-semibold text-[25px] leading-[106%] tracking-[-0.01em]">
        {title}
      </h4>

      <ul className="mt-5 space-y-3">
        {items.map((it) => {
          const isExternal = it.href.startsWith("http");
          return (
            <li key={it.label}>
              <Link
                href={it.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer" : undefined}
                className="font-poppins text-white/90 font-normal text-[25px] leading-[106%] tracking-[-0.01em] hover:text-white transition-colors"
              >
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="w-full bg-[#483289]">
      {/* alto general como tu captura */}
      <div className="mx-auto max-w-[1440px] px-6 py-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Logo grande izquierda */}
          <div className="flex items-start gap-6">
            <div className="relative h-[210px] w-[210px] shrink-0">
              <Image
                src="/logo/KXXN_logo.png"
                alt="Kiichpam Xunáan"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Columnas */}
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-16 md:gap-20">
            <FooterColumn title="About" items={FOOTER.about} />
            <FooterColumn title="Contact" items={FOOTER.contact} />
            <FooterColumn title="Support" items={FOOTER.support} />
          </div>
        </div>
      </div>
    </footer>
  );
}
