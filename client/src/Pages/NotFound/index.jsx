export default function NotFound({ onNavigate }) {
  const handleHomeClick = (event) => {
    if (event.metaKey || event.ctrlKey || event.button === 1) return
    event.preventDefault()
    onNavigate('/')
  }

  return (
    <section className="flex min-h-[65vh] flex-col items-center justify-center bg-[#0F2A2A] px-6 pt-24 text-center text-white">
      <p className="text-sm font-semibold tracking-[0.2em] text-[#F5D033]">
        ERROR 404
      </p>
      <h1 className="mt-4 text-4xl font-bold md:text-6xl">Page not found</h1>
      <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/70 md:text-base">
        The page you’re looking for may have moved or no longer exists.
      </p>
      <a
        href="/"
        onClick={handleHomeClick}
        className="mt-8 inline-flex items-center bg-[#F5D033] px-6 py-3 text-sm font-bold text-[#0D0A0E] no-underline transition-colors hover:bg-white"
      >
        Return home
      </a>
    </section>
  )
}
