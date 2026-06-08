export default function Page() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white">
      <p className="mb-1 text-sm text-gray-500">presiona aquí</p>
      <svg 
        className="mb-3 h-5 w-5 text-gray-400 animate-bounce" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
      <a
        href="https://wa.me/573148444977"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-2xl bg-green-500 px-12 py-6 text-2xl font-bold text-white shadow-lg transition-all hover:bg-green-600 hover:scale-105 active:scale-95"
      >
        Chatear por WhatsApp
      </a>
    </main>
  )
}
