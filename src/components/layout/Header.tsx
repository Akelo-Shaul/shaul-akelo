'use client'
import { motion } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLoader } from "./LoaderContext"
import Button from "../ui/Button"
import { useQuote } from "../quote/QuoteContext"

// Routes whose top section has a light background — the header needs dark text there.
// Matched by prefix, so "/services" also covers every /services/[slug] page.
const lightRoutes = ["/about", "/contact", "/start", "/services", "/discovery-sprint"]
const isLight = (path: string) =>
  lightRoutes.some((r) => path === r || path.startsWith(`${r}/`))

export default function Header() {
  const { introDone } = useLoader()
  const { openQuote } = useQuote()
  const pathname = usePathname()
  const onLight = isLight(pathname)

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : -16 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`absolute inset-x-0 top-0 z-30 flex items-center px-5 pt-5 md:px-8 ${
        onLight ? "text-black" : "text-white"
      }`}
    >
      {/* spacer, matching the right-hand column, keeps the title centered */}
      <div className="flex-1" />

      <div className="flex flex-1 justify-center">
        <Link href="/" className="text-xl md:text-2xl">
          Shaul Akelo
        </Link>
      </div>

      <div className="flex flex-1 justify-end">
        {/* Opens the quote drawer rather than navigating — no href, so Button renders a
            <button> and the onClick fires. Outline, with the label and icon in the accent
            colour; it reads on both the dark and the light page tops.
            (Was: text-black on light pages, text-white on dark ones.) */}
        <div className="hidden md:block">
          <Button label="Get a Quote" onClick={openQuote} outline textColor="text-[#8D742A]" />
        </div>
        {/* Phones: the same action as an icon only, in the same top-right spot. */}
        <div className="-mr-2 md:hidden">
          <Button label="Get a Quote" onClick={openQuote} outline iconOnly textColor="text-[#8D742A]" />
        </div>
      </div>
    </motion.header>
  )
}
