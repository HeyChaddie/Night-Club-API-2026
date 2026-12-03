export default function Booktableheader() {
  return (
    <section className="relative mb-auto flex min-h-[150px] items-center justify-center bg-[url('/assets/bg/footerbg.jpg')] bg-cover bg-center bg-no-repeat p-6 text-center text-white">
      <div aria-hidden="true" className="absolute inset-0 bg-black/75"></div>
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-[32px] md:text-[38px] font-medium tracking-[7.5%]">BOOK TABLE</h1>
        <img src="/assets/bottom_line2.png" alt="Pink bottom line" />
      </div>
    </section>
  );
}
