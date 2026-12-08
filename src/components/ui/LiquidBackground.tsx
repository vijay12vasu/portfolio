export function LiquidBackground() {
  return (
    <div className="site-atmosphere fixed inset-0 -z-10 overflow-hidden bg-background" aria-hidden="true">
      <div className="site-atmosphere-cyan absolute -left-[20rem] top-[14%] h-[48rem] w-[48rem] rounded-full" />
      <div className="site-atmosphere-indigo absolute -right-[22rem] top-[38%] h-[50rem] w-[50rem] rounded-full" />
      <div className="site-atmosphere-amber absolute left-[24%] bottom-[-14rem] h-[42rem] w-[42rem] rounded-full" />
      <div className="site-atmosphere-grid absolute inset-0" />
    </div>
  );
}
