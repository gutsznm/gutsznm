import { FiArrowUpRight } from "react-icons/fi";
import { site } from "@/lib/site";

const articles = [
  {
    title: "Database Pessimistic Locking untuk Menangani Flash Sale",
    date: "5 Agustus 2026",
    link: "https://medium.com/@denisahendra/database-pessimistic-locking-untuk-menangani-flash-sale-96a80f7ce3fe",
  },
];

export default function Articles() {
  return (
    <section id="articles" className="bg-[#f6f5f4] px-6 py-20 sm:px-8 md:py-24">
      <div className="mx-auto max-w-270">
        <h2 className="mb-8 text-[36px] font-bold leading-[1.08] tracking-[-1px] text-[#000000] sm:text-[44px]">
          Tulisan.
        </h2>

        <div className="space-y-3">
          {articles.map((article) => (
            <a
              key={article.link}
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 rounded-xl border border-[#e6e6e6] bg-white p-6 transition-colors hover:border-[#0075de]"
            >
              <span>
                <span className="block text-[18px] font-semibold leading-[1.4] text-[#000000]">
                  {article.title}
                </span>
                <span className="mt-1 block text-[14px] text-[#615d59]">
                  {article.date}
                </span>
              </span>
              <FiArrowUpRight className="h-5 w-5 shrink-0 text-[#0075de]" />
            </a>
          ))}
        </div>

        <a
          href={site.medium}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0075de] hover:text-[#005bab]"
        >
          Semua tulisan di Medium
          <FiArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
