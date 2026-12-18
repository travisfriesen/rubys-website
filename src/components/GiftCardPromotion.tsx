import { useEffect, useRef, useState } from "react";
import { FaChevronDown, FaTimes } from "react-icons/fa";

const saleEnds = Date.parse("2026-12-26T00:00:00-05:00");
const saleUrl = "https://app.squareup.com/gift/MLS1X7DAKV2QQ/order";

interface GiftCardPromotionProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

function getRemainingSeconds() {
  return Math.max(0, Math.ceil((saleEnds - Date.now()) / 1_000));
}

export default function GiftCardPromotion({ isOpen, onToggle, onClose }: GiftCardPromotionProps) {
  const [remainingSeconds, setRemainingSeconds] = useState(getRemainingSeconds);
  const isActive = remainingSeconds > 0;
  const promotionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isActive) return;

    const timer = window.setInterval(() => setRemainingSeconds(getRemainingSeconds()), 1_000);
    return () => window.clearInterval(timer);
  }, [isActive]);

  useEffect(() => {
    if (!isOpen || !isActive) return;

    function handleOutsideClick(event: PointerEvent) {
      if (event.target instanceof Node && !promotionRef.current?.contains(event.target)) {
        onClose();
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (promotionRef.current?.contains(document.activeElement)) {
        triggerRef.current?.focus();
      }
      onClose();
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, isActive, onClose]);

  if (!isActive) return null;

  const countdown = [
    { label: "Days", value: Math.floor(remainingSeconds / 86_400) },
    { label: "Hours", value: Math.floor(remainingSeconds / 3_600) % 24 },
    { label: "Min", value: Math.floor(remainingSeconds / 60) % 60 },
    { label: "Sec", value: remainingSeconds % 60 },
  ];

  return (
    <div ref={promotionRef} className="shrink-0 min-[902px]:relative">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="gift-card-promotion"
        onClick={onToggle}
        className="flex min-h-11 items-center gap-1 rounded-full bg-r-yellow px-2 text-xs font-bold whitespace-nowrap text-r-black hover:bg-[#ffe395] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-r-text min-[380px]:text-sm min-[902px]:gap-2 min-[902px]:text-base"
      >
        <span>Gift Card Sale</span>
        <FaChevronDown
          aria-hidden="true"
          className={`hidden size-3 min-[380px]:block ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <section
        id="gift-card-promotion"
        aria-labelledby="gift-card-promotion-title"
        hidden={!isOpen}
        className="absolute inset-x-3 top-full z-30 mt-2 rounded-2xl border-2 border-r-yellow bg-[#fff8e5] px-5 pt-5 pb-6 text-center text-r-black shadow-xl min-[902px]:inset-x-auto min-[902px]:left-1/2 min-[902px]:mt-5 min-[902px]:w-80 min-[902px]:-translate-x-1/2"
      >
        <button
          type="button"
          aria-label="Dismiss gift card sale"
          onClick={() => {
            triggerRef.current?.focus();
            onClose();
          }}
          className="absolute right-2 top-2 grid size-11 place-items-center rounded-full text-r-red hover:bg-r-yellow/40 focus-visible:outline-2 focus-visible:outline-r-red"
        >
          <FaTimes aria-hidden="true" />
        </button>
        <p className="px-8 text-sm font-bold">Gift Card Sale</p>
        <h2
          id="gift-card-promotion-title"
          className="mt-2 text-5xl leading-none font-bold text-r-red"
        >
          Save $5
        </h2>
        <p className="mt-2 text-lg">On each gift card under $70</p>
        <p className="mt-1 text-sm">
          Code <strong>CHRISTMAS2026</strong> is required at checkout.
        </p>
        <div className="mt-4 border-t border-r-yellow pt-3">
          <p className="text-sm font-semibold">Sale ends in</p>
          <div
            role="timer"
            aria-label="Time remaining in the gift card sale"
            className="mx-auto mt-2 grid max-w-64 grid-cols-4 gap-1.5"
          >
            {countdown.map(({ label, value }) => (
              <div key={label} className="rounded-lg bg-r-yellow/30 px-1 py-1.5">
                <span className="block text-xl leading-tight font-bold text-r-red tabular-nums">
                  {String(value).padStart(2, "0")}
                </span>
                <span className="block text-xs">{label}</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs">Ends December 25 at 11:59 p.m. CDT</p>
        </div>
        <a
          href={saleUrl}
          className="mt-3 inline-flex min-h-11 items-center justify-center rounded-lg bg-r-red px-4 text-sm font-bold text-r-text hover:bg-[#82130c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-r-red"
        >
          Shop gift cards
        </a>
      </section>
    </div>
  );
}
