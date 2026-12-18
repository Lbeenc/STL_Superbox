import { Logo } from "@/components/logo"
import { site } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="bg-navy text-[#C3CBDB]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex flex-col gap-3 text-white">
          <Logo />
          <p className="max-w-sm text-sm text-[#8A96AE]">
            Independent local reseller of SuperBox products.
          </p>
        </div>
        <div className="flex flex-col gap-1 text-sm md:text-right">
          <a href={`tel:${site.phoneHref}`} className="hover:text-white">{site.phoneDisplay}</a>
          <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
          <p className="text-[#8A96AE]">© <CopyrightYear /> {site.name}</p>
        </div>
      </div>
    </footer>
  )
}

async function CopyrightYear() {
  "use cache"
  return new Date().getFullYear()
}
