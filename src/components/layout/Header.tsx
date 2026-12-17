'use client'
import { motion } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLoader } from "./LoaderContext"
import Button from "../ui/Button"
import { useQuote } from "../quote/QuoteContext"

// Routes whose top section has a light background — the header needs dark text there.
// Matched by prefix, so "/services" also covers every /services/[slug] page.
const lightRoutes = ["/about", "/contact", "/start", "/services"]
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
      {/* spacer keeps the title centered on desktop */}
      <div className="hidden flex-1 md:block" />

      <div className="flex flex-1 justify-center">
        <Link href="/" className="text-xl md:text-2xl">
          Shaul Akelo
        </Link>
      </div>

      <div className="hidden flex-1 justify-end md:flex">
        {/* Opens the quote drawer rather than navigating — no href, so Button renders a
            <button> and the onClick fires. */}
        <Button
          label="Get a Quote"
          onClick={openQuote}
          outline
          textColor={onLight ? "text-black" : "text-white"}
        />
      </div>
    </motion.header>
  )
}
