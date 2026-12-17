import { Button } from "@/components/Button";
import GiftCardPromotion from "@/components/GiftCardPromotion";
import { useCallback, useState } from "react";
import { FaBars } from "react-icons/fa";

const navigationLinks = [
  { href: "/golf", label: "Golf" },
  { href: "/minigolf", label: "Mini Golf" },
  { href: "/hotdogcart", label: "Hot Dog Cart" },
  { href: "/arcade", label: "Boardwalk Station" },
];

export default function Navbar() {
  const [openPanel, setOpenPanel] = useState<"sale" | "menu" | null>("sale");
  const closePromotion = useCallback(() => {
    setOpenPanel((panel) => (panel === "sale" ? null : panel));
  }, []);

  return (
    <nav
      aria-label="Main navigation"
      className="relative flex items-center gap-x-1 bg-r-red text-r-text min-[400px]:gap-x-2 min-[902px]:gap-x-4"
    >
      <div className="ml-2 flex min-h-20 shrink-0 items-center min-[400px]:ml-3 min-[902px]:ml-6">
        <img
          src="/rubys.svg"
          alt="Ruby's Paradise Logo"
          width={68}
          height={68}
          className="size-9 min-[400px]:size-12 min-[902px]:size-[68px]"
        />
      </div>
      <div className="mr-auto text-sm min-[450px]:text-lg min-[902px]:text-2xl">
        <Button href="/" label="Ruby's Paradise" />
      </div>
      <GiftCardPromotion
        isOpen={openPanel === "sale"}
        onToggle={() => setOpenPanel((panel) => (panel === "sale" ? null : "sale"))}
        onClose={closePromotion}
      />
      <button
        type="button"
        aria-label="Toggle navigation"
        aria-controls="navigation-links"
        aria-expanded={openPanel === "menu"}
        onClick={() => setOpenPanel((panel) => (panel === "menu" ? null : "menu"))}
        className="mr-2 grid size-11 shrink-0 place-items-center focus-visible:outline-2 min-[400px]:mr-3 min-[902px]:hidden"
      >
        <FaBars size={24} aria-hidden="true" />
      </button>
      <div
        id="navigation-links"
        className={`absolute inset-x-0 top-full z-20 flex-col gap-1 bg-r-red py-2 min-[902px]:static min-[902px]:mr-6 min-[902px]:flex min-[902px]:flex-row min-[902px]:gap-5 min-[902px]:py-0 ${openPanel === "menu" ? "flex" : "hidden"}`}
      >
        {navigationLinks.map(({ href, label }) => (
          <div key={href} className="flex min-h-11 items-center">
            <Button href={href} label={label} onClick={() => setOpenPanel(null)} />
          </div>
        ))}
      </div>
    </nav>
  );
}
