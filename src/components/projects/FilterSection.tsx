import { CiSearch } from "react-icons/ci";
import { LuChevronsUpDown } from "react-icons/lu";
import { TbArrowsShuffle } from "react-icons/tb";

export type PlatformOption = { value: string; label: string }

interface FilterSectionProps {
    /** How many projects the current tab holds, for the "Search N projects" placeholder. */
    total: number
    query: string
    onQueryChange: (query: string) => void
    /** '' means all platforms. */
    platform: string
    onPlatformChange: (platform: string) => void
    /** Platforms present in the current tab. With fewer than two there is nothing to filter. */
    platformOptions: PlatformOption[]
    onRandomize: () => void
}

export default function FilterSection({
    total,
    query,
    onQueryChange,
    platform,
    onPlatformChange,
    platformOptions,
    onRandomize,
}: FilterSectionProps) {
    const canFilter = platformOptions.length > 1

    return (
        <div className="flex flex-col md:flex-row md:text-lg max-w-4xl gap-4 p-2 md:px-8">
            <label className="flex-2 flex items-center border border-white p-2 gap-3 focus-within:outline focus-within:outline-white">
                <CiSearch size={24} aria-hidden />
                <span className="sr-only">Search projects</span>
                <input
                    type="search"
                    value={query}
                    onChange={(e) => onQueryChange(e.target.value)}
                    placeholder={`Search ${total} project${total === 1 ? '' : 's'}`}
                    className="w-full min-w-0 bg-transparent text-white placeholder:text-white outline-none"
                />
            </label>

            <div className="flex justify-between gap-4">
                {/* A native select keeps keyboard and screen-reader support; it is restyled to look
                    like the original box, with the chevron icon laid over it. */}
                <label className="relative flex flex-1 items-center border border-white focus-within:outline focus-within:outline-white">
                    <span className="sr-only">Filter by platform</span>
                    <select
                        value={platform}
                        onChange={(e) => onPlatformChange(e.target.value)}
                        disabled={!canFilter}
                        className="w-full cursor-pointer appearance-none bg-transparent p-2 pr-10 text-white outline-none disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <option value="" className="text-black">Filter by platform</option>
                        {platformOptions.map((option) => (
                            <option key={option.value} value={option.value} className="text-black">
                                {option.label}
                            </option>
                        ))}
                    </select>
                    <LuChevronsUpDown size={24} aria-hidden className="pointer-events-none absolute right-2" />
                </label>
                <button
                    type="button"
                    onClick={onRandomize}
                    className="flex items-center border border-white bg-white text-black hover:bg-black hover:text-white p-2 gap-3"
                >
                    <TbArrowsShuffle size={24} aria-hidden />
                    <span>Randomize</span>
                </button>
            </div>
        </div>
    )
}
