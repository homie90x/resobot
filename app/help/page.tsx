import Link from "next/link";
import SiteNav from "../_components/site-nav";

export default function HelpPage() {
  return (
    <main className="min-h-screen bg-[#7A0019] text-[#FFCC33] flex flex-col p-6 sm:p-10 font-sans">
      <header className="flex justify-between items-center text-lg font-medium tracking-tight">
        <SiteNav />
      </header>
      <section className="flex flex-1 flex-col items-center justify-center text-center">
        <h1 className="text-5xl sm:text-7xl tracking-tight">Help</h1>
        <p className="mt-4 max-w-xl text-base sm:text-lg">
          Ask Udesign a question from the home page using the message box.
        </p>
        <Link href="/" className="mt-6 hover:opacity-80 transition">
          Return to Udesign
        </Link>
      </section>
    </main>
  );
}
