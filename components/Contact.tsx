import {
  FiArrowUpRight,
  FiFileText,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";
import { site } from "@/lib/site";

const channels = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: FiMail,
  },
  {
    label: "LinkedIn",
    value: "/in/denisahendra",
    href: site.linkedin,
    icon: FiLinkedin,
  },
  { label: "GitHub", value: "@gutsznm", href: site.github, icon: FiGithub },
  { label: "CV", value: "Buka PDF", href: site.resumeUrl, icon: FiFileText },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-white px-6 py-20 sm:px-8 md:py-24">
      <div className="mx-auto max-w-270">
        <div className="relative overflow-hidden rounded-xl bg-[#213183] px-6 py-12 text-white sm:px-10 sm:py-14">
          <div className="absolute -right-16 -top-20 h-52 w-52 rounded-full bg-sticker-sky/20" />
          <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-sticker-sky/10" />

          <div className="relative max-w-2xl">
            <h2 className="text-[38px] font-bold leading-[1.05] tracking-[-1px] sm:text-[52px]">
              Terbuka untuk <span className="text-sticker-sky">kerja.</span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-[1.6] text-white/80">
              Junior Cloud/DevOps, IT Infrastructure, NOC, Data Center, atau
              Technical Support. Berbasis di {site.location}.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {channels.map(({ label, value, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith("http") && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
              className="flex items-center gap-3 rounded-xl border border-[#e6e6e6] px-4 py-4 transition-colors hover:border-[#0075de] hover:bg-[#f6f5f4]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f6f5f4] text-[#0075de]">
                <Icon className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] text-[#615d59]">{label}</span>
                <span className="block truncate text-[15px] font-medium text-[#31302e]">
                  {value}
                </span>
              </span>
              <FiArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-[#615d59]" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
