import Link from "next/link";

export default function MenuPage() {
  const menuItems = [
    { title: "General Guide", href: "/menu/general-guide" },
    { title: "Poster Guide", href: "/menu/poster-guide" },
    { title: "Reel Guide", href: "/menu/reel-guide" },
    { title: "Long form video Guide", href: "/menu/long-form-video-guide" },
    { title: "Photoshop Tutorials", href: "/menu/photoshop-tutorials" },
    { title: "After Effects Tutorials", href: "/menu/after-effects-tutorials" },
  ];

  return (
    <div className="min-h-screen bg-[#7A0019] text-[#FFCC33] flex flex-col justify-between p-6 sm:p-10 font-sans selection:bg-[#FFCC33] selection:text-[#7A0019]">
      {/* Top Navigation */}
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

      {/* Main Menu List */}
      <main className="my-auto py-8">
        <ul className="space-y-1 sm:space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link
                href={item.href}
                className="block text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-tight sm:leading-none hover:opacity-80 transition w-max"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </main>

      {/* Bottom Footer Branding */}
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