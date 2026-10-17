export function AmbientBackground() {
  return (
    <>
      {/* Matte Black Subtle Grid Background */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.14]"
        style={{
          backgroundImage: `radial-gradient(rgba(168, 85, 247, 0.45) 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Ambient Glowing Purple Nebulas (Only purple and black) */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[820px] h-[550px] bg-gradient-to-b from-purple-600/25 via-purple-900/15 to-transparent blur-[140px]" />
        <div className="absolute top-1/3 -left-48 w-[500px] h-[500px] bg-purple-900/20 blur-[150px]" />
        <div className="absolute top-2/3 -right-48 w-[550px] h-[550px] bg-purple-950/20 blur-[160px]" />
      </div>
    </>
  );
}
