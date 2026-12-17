import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COMPANY_DATA } from "@/data/company";

/** Named clients and real projects, each linked to its project page. Real items only. */
const PROOF = [
  { client: "Nigerian Navy", project: "100 housing units, Kuje barracks, Abuja", href: "/projects/nigerian-navy-barracks-kuje" },
  { client: "Nigerian Navy", project: "Barracks quarters, Atimbo, Cross River", href: "/projects/navy-barracks-atimbo" },
  { client: "RCCG", project: "Mission House, Redemption Camp", href: "/projects/rccg-mission-house" },
];

/** Trust strip under the homepage hero: who we have built for, plus registration facts. */
export function ProofStrip() {
  const engineer = COMPANY_DATA.leadership.find((p) => p.credentials.includes("COREN"));
  return (
    <section aria-label="Clients and credentials" className="w-full border-y border-black/10 bg-white px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-[1300px] flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
        <p className="shrink-0 font-[Urbanist] text-xs font-bold uppercase tracking-[2px] text-[#800020]">Built for</p>
        <ul className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
          {PROOF.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="group flex items-start gap-2">
                <span>
                  <span className="block font-heading text-[20px] font-bold uppercase leading-none text-black group-hover:text-[#800020]">
                    {item.client}
                  </span>
                  <span className="mt-1 block font-[Urbanist] text-[14px] font-semibold leading-[1.35] text-black/65">{item.project}</span>
                </span>
                <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#800020]" />
              </Link>
            </li>
          ))}
        </ul>
        <p className="font-[Urbanist] text-[13px] font-semibold leading-[1.5] text-black/60 lg:max-w-[220px]">
          Building since {COMPANY_DATA.founded}. CAC RC {COMPANY_DATA.cacNumber}.
          {engineer && <> Lead engineer COREN-registered.</>}
        </p>
      </div>
    </section>
  );
}
