"use client";

export default function Newsletter() {
  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    let message = "Tilmeldingen kunne ikke gennemføres. Prøv igen.";

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/newsletters`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.get("email") }),
      });

      if (response.ok) {
        message = "Tak for din tilmelding! Tjek din indbakke.";
        form.reset();
      }
    } catch {
      message = "Der kunne ikke oprettes forbindelse. Prøv igen senere.";
    }

    window.alert(message);
  }

  return (
    <section className="bg-black flex flex-col tracking-widest py-15">
      <div className="justify-items-center">
        <h2 className="text-white font-medium text-[18px] text-center mt-8 mb-4 tracking-[2%]">WANT THE LATEST NIGHTCLUB NEWS</h2>
        <p className="text-white font-medium text-center max-w-xs md:max-w-lg">
          Subscribe to our newsletter and never miss an <span className="text-[#FF2A70]">Event</span>
        </p>
      </div>
      <div className="justify-items-center">
        <form
          className="flex flex-col items-center text-white p-4 gap-4 w-full md:flex md:flex-row md:justify-center md:items-end md:gap-10 mt-4 md:mt-6"
          onSubmit={handleSubmit}
        >
          <input
            className="text-[18px] text-white placeholder:text-white px-6 py-3 border-solid border-b-2 tracking-[2%] w-full max-w-sm"
            placeholder="Enter Your Email"
            type="email"
            id="email"
            name="email"
            required
          />
          <button
            type="submit"
            className="text-[18px] font-medium text-center text-white cursor-pointer border-solid border-t-2 border-b-2 p-4 tracking-[2%] px-8 py-3 hover:text-[#FF2A70] active:text-[#FF2A70]"
          >
            SUBSCRIBE
          </button>
        </form>
      </div>
    </section>
  );
}
