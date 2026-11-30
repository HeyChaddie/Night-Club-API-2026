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
    <section className="bg-black flex flex-col tracking-widest">
      <div className="justify-items-center m-4">
        <h2 className="text-white mt-8 mb-4">WANT THE LATEST NIGHTCLUB NEWS</h2>
        <p className="text-white w-70">
          Subscribe to our newsletter and never miss an <span className="text-pink-700">Event</span>
        </p>
      </div>
      <div className=" justify-items-center">
        <form className="flex flex-col items-center text-white p-4 gap-4" onSubmit={handleSubmit}>
          <input className="block text-l text-white p-4 outline-solid" placeholder="Enter your email" type="email" id="email" name="email" required />
          <button type="submit" className="text-l font-bold text-center text-white cursor-pointer outline-solid p-4">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
