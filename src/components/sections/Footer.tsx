export function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-[rgba(242,239,233,0.08)] bg-background py-10 md:py-12">
      <div className="mx-auto flex max-w-6xl items-center justify-center px-6 md:px-12 lg:px-36 xl:px-20 2xl:px-12">
        <div className="flex flex-col items-center gap-3 text-center md:flex-row md:gap-6">
          <span className="font-mono text-[10px] uppercase tracking-widest text-text-subtle">
            Still curious. Still building.
          </span>
          <span className="hidden text-text-subtle/40 md:inline">/</span>
          <span className="font-display text-lg font-semibold tracking-tight text-text-main">
            Vijayaragavan R.
          </span>
        </div>
      </div>
    </footer>
  );
}
