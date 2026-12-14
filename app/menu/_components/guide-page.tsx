import Link from "next/link";

interface GuideSection {
  title: string;
  description: string;
  steps?: string[];
}

interface GuidePageProps {
  title: string;
  sections: GuideSection[];
}

export default function GuidePage({ title, sections }: GuidePageProps) {
  return (
    <div className="min-h-screen bg-[#7A0019] text-[#FFCC33] flex flex-col p-6 sm:p-10 font-sans selection:bg-[#FFCC33] selection:text-[#7A0019]">
      <header className="flex justify-between items-center text-lg font-medium tracking-tight">
        <Link href="/menu" className="hover:opacity-80 transition">
          Menu
        </Link>
        <Link href="/" className="hover:opacity-80 transition">
          Home
        </Link>
        <Link href="/help" className="hover:opacity-80 transition">
          Help
        </Link>
      </header>

      <main className="w-full max-w-4xl mx-auto flex-1 py-12 sm:py-16">
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight">
          {title}
        </h1>
        <div className="mt-10 space-y-10">
          {sections.map((section) => (
            <section key={section.title} className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                {section.title}
              </h2>
              <p className="max-w-3xl text-base sm:text-lg leading-relaxed">
                {section.description}
              </p>
              {section.steps && (
                <ol className="list-decimal list-inside space-y-2 text-base sm:text-lg">
                  {section.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              )}
            </section>
          ))}
        </div>
      </main>

      <footer className="flex justify-between items-end">
        <div className="text-xl sm:text-2xl font-bold tracking-tight">
          Udesign<span className="text-xs sm:text-sm align-top ml-0.5">™</span>
        </div>
        <div className="text-2xl sm:text-3xl font-extrabold tracking-widest uppercase">
          ORL
        </div>
      </footer>
    </div>
  );
}
