import Image from "next/image";

export function AuthModalIllustration() {
  return (
    <div className="relative md:w-5/12 bg-[#06050b] p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-purple-950/60 overflow-hidden">
      <div className="relative z-10">
        <span
          className="text-xl font-black tracking-wider text-white"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          EEVOLUTION
        </span>
        <p className="text-xs text-purple-300/80 mt-1">
          Gateway to modern electrical engineering &amp; GATE resources.
        </p>
      </div>

      <div className="relative my-6 w-full h-48 sm:h-56 md:h-64 rounded-xl overflow-hidden">
        <Image
          src="/iilustration1.png"
          alt="Electrical Evolution Illustration"
          fill
          className="object-contain"
          priority
        />
      </div>

      <div className="relative z-10 text-[11px] text-zinc-500">
        Join thousands of EE undergraduates and researchers across top institutes.
      </div>
    </div>
  );
}
