"use client";

export default function Newsletter() {
  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    let message = "Subscription could not be processed. Please try again.";

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/newsletters`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.get("email") }),
      });

      if (response.ok) {
        message = "Thank you for subscribing, you will now receive our newsletter!";
        form.reset();
      }
    } catch {
      message = "Could not establish connection. Please try again later.";
    }

    window.alert(message);
  }

  return (
    <section className="bg-black flex flex-col tracking-widest py-15">
      <div className="justify-items-center">
        <h2 className="font-medium text-lg md:text-[20px] text-center mt-8 mb-4 tracking-[2%]">WANT THE LATEST NIGHTCLUB NEWS</h2>
        <p className="font-medium md:text-lg text-center max-w-xs md:max-w-lg">
          Subscribe to our newsletter and never miss an <span className="text-accent">Event</span>
        </p>
      </div>
      <div className="justify-items-center">
        <form
          className="flex flex-col items-center p-4 gap-4 w-full md:flex md:flex-row md:justify-center md:items-end md:gap-10 mt-4 md:mt-6"
          onSubmit={handleSubmit}
        >
          <input
            className="text-lg placeholder:text-white px-6 py-3 border-solid border-b-2 tracking-[2%] w-full max-w-sm"
            placeholder="Enter Your Email"
            type="email"
            id="email"
            name="email"
            required
          />
          <button
            type="submit"
            className="text-lg font-medium text-center cursor-pointer border-solid border-t-2 border-b-2 p-4 tracking-[2%] px-8 py-3 hover:text-accent active:text-accent transition-colors duration-300"
          >
            SUBSCRIBE
          </button>
        </form>
      </div>
    </section>
  );
}
