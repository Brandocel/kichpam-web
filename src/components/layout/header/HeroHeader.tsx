"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/common/Container";

const NAV = [
  { label: "Paquetes", href: "#paquetes" },
  { label: "Cenotes", href: "#cenotes" },
  { label: "Galería", href: "#galeria" },
  { label: "Contacto", href: "#contacto" },
  { label: "Blog", href: "#blog" },
];

export function HeroHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 h-[220px] bg-gradient-to-b from-[#C028B9]/90 via-[#C028B9]/35 to-transparent" />

        <Container>
          <div className="relative h-[220px]">
            <div className="grid h-[105px] grid-cols-[1fr_auto_1fr] items-center">
              {/* IZQUIERDA: Logo */}
              <div className="flex items-center">
                <Link href="/" className="flex items-center">
                  <Image
                    src="/logo/KXXNlogo.png"
                    alt="K'ICH PAM XUNAAN"
                    width={311}
                    height={175}
                    priority
                    className="h-auto w-[190px] select-none"
                  />
                </Link>
              </div>

              {/* CENTRO: Nav -> ahora recargado hacia la derecha */}
              <nav
                className="
                  hidden md:flex items-center
                  gap-6 lg:gap-8
                  justify-self-end
                  pr-2 lg:pr-6
                "
              >
                {NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="
                      text-[16px] lg:text-[18px]
                      font-[500] leading-none
                      text-white/90 transition hover:text-white
                      whitespace-nowrap
                    "
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              {/* DERECHA: botón móvil */}
              <div className="flex justify-end">
                <button
                  type="button"
                  className="md:hidden rounded-lg px-3 py-2 text-white/90 hover:text-white"
                  aria-label="Abrir menú"
                >
                  ☰
                </button>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
}
