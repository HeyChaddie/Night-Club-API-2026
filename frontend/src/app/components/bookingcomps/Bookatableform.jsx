"use client";

import { toast } from "sonner";

export default function Bookatableform() {
  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/reservations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          table: formData.get("table"),
          guests: formData.get("guests"),
          date: formData.get("date"),
          phone: formData.get("phone"),
          comment: formData.get("comment"),
        }),
      });
      /* Der er blevet sparret med AI i forhold til hvordan man sætter toast op*/
      if (response.ok) {
        toast.success("Your table reservation has been confirmed!");
        form.reset();
      } else {
        const result = await response.json();

        toast.error(result?.error?.message || "The table could not be reserved.");
      }
    } catch {
      toast.error("Could not establish connection. Please try again later.");
    }
  }
  return (
    <section className="mx-auto flex w-full items-center justify-center bg-black px-2 py-4 text-white">
      <div className="mx-auto flex w-full max-w-4xl flex-col text-center p-4">
        <h1 className="text-left text-2xl font-bold tracking-widest">BOOK A TABLE</h1>
        <form className="mt-4 grid w-full grid-cols-1 gap-6 text-left" onSubmit={handleSubmit}>
          <div className="flex w-full flex-col gap-4 md:flex-row md:gap-4">
            <label className="flex w-full">
              <input className="w-full p-3 text-white outline-solid" placeholder="Your Name" type="text" name="name" required />
            </label>
            <label className="flex w-full">
              <input className="w-full p-3 text-white outline-solid" placeholder="Your Email" type="email" name="email" required />
            </label>
          </div>
          <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
            <label className="block">
              <input
                className="w-full p-3 text-white outline-solid"
                placeholder="Table Number"
                type="number"
                name="table"
                min="1"
                max="15"
                required
              />
            </label>
            <label className="block">
              <input className="w-full p-3 text-white outline-solid" placeholder="Number of Guests" type="number" name="guests" min="1" required />
            </label>
          </div>
          <div className="flex w-full flex-col gap-4 md:flex-row md:gap-4">
            <label className="flex w-full flex-col gap-1">
              <input className="w-full p-3 text-white outline-solid" placeholder="Choose Night" type="date" name="date" required />
            </label>
            <label className="flex w-full flex-col gap-1">
              <input className="w-full p-3 text-white outline-solid" placeholder="Your Contact Number" type="tel" name="phone" required />
            </label>
          </div>
          <label className="flex w-full flex-col gap-1">
            <textarea
              className="h-40 w-full resize-none p-3 text-left align-top text-white outline-solid"
              name="comment"
              placeholder="Your Comment"
            />
          </label>
          <button type="submit" className="ml-auto w-40 cursor-pointer border-t-3 border-b-3 p-4 text-center text-lg font-bold text-white">
            RESERVE
          </button>
        </form>
      </div>
    </section>
  );
}
