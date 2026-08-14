import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="w-full min-h-svh bg-savora-brown text-savora-ivory flex flex-col items-center justify-center p-6 text-center">
      <span className="text-[11px] font-sans tracking-[0.3em] text-savora-gold uppercase mb-6">
        THE TABLE IS ELSEWHERE
      </span>

      <h1 className="font-serif text-5xl sm:text-7xl font-light tracking-tight text-savora-ivory mb-6">
        We Couldn&apos;t Find That Page.
      </h1>

      <p className="font-sans text-sm sm:text-base text-savora-beige/80 max-w-md mb-10 leading-relaxed">
        The page you&apos;re looking for may have moved or no longer exists.
      </p>

      <Link
        href="/"
        className="px-8 py-4 text-xs font-sans tracking-[0.2em] font-medium uppercase text-savora-brown bg-savora-gold hover:bg-savora-beige transition-colors rounded-sm shadow-lg"
      >
        RETURN TO SAVORA
      </Link>
    </main>
  );
}
