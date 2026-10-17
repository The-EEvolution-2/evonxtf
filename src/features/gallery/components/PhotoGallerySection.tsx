import Image from "next/image";
import { PHOTO_GALLERY } from "@/features/curriculum/data/curriculumData";

export function PhotoGallerySection() {
  return (
    <section id="gallery" className="relative z-20 w-full mb-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-10 flex flex-col md:flex-row md:items-end justify-between">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2">
            Inside The Community
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            We....
          </h2>
        </div>
        <p className="text-sm text-zinc-400 mt-2 md:mt-0 max-w-md">
          What we the EEvolution members enjoy every day — hands-on testing, hardware builds, and collaborative electrical engineering.
        </p>
      </div>

      {/* Infinite Horizontal Scrolling Marquee Track with gradient fade edges */}
      <div className="relative w-full overflow-hidden py-4">
        <div className="absolute top-0 bottom-0 left-0 w-24 sm:w-36 bg-gradient-to-r from-[#09090b] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 sm:w-36 bg-gradient-to-l from-[#09090b] to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee flex gap-8 items-center">
          {[...PHOTO_GALLERY, ...PHOTO_GALLERY].map((item, idx) => (
            <div
              key={idx}
              className="w-[320px] sm:w-[420px] md:w-[480px] shrink-0 rounded-3xl overflow-hidden bg-zinc-950/70 shadow-2xl transition-transform duration-500 hover:scale-[1.02]"
            >
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-zinc-950 to-transparent backdrop-blur-[2px] pointer-events-none" />
              </div>

              <div className="p-6 bg-zinc-950">
                <div className="text-xs font-mono text-purple-400/90 mb-1">
                  {item.category}
                </div>
                <h3 className="text-lg font-bold text-white mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
