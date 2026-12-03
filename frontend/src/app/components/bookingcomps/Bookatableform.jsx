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
        <h1 className="text-left text-[32px] md:text-[38px] font-bold tracking-[7.5%]">BOOK A TABLE</h1>
        <form className="mt-4 grid w-full grid-cols-1 gap-6 text-left" onSubmit={handleSubmit}>
          <div className="flex w-full flex-col gap-4 md:flex-row md:gap-4">
            <label className="flex w-full">
              <input
                className="w-full px-6 py-7 text-[16px] md:text-lg tracking-[2%] border border-solid border-white placeholder:text-white"
                placeholder="Your Name"
                type="text"
                name="name"
                required
              />
            </label>
            <label className="flex w-full">
              <input
                className="w-full px-6 py-7 text-[16px] md:text-lg tracking-[2%] border border-solid border-white placeholder:text-white"
                placeholder="Your Email"
                type="email"
                name="email"
                required
              />
            </label>
          </div>
          <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
            <label className="block">
              <input
                className="w-full px-6 py-7 text-[16px] md:text-lg tracking-[2%] border border-solid border-white placeholder:text-white"
                placeholder="Table Number"
                type="number"
                name="table"
                min="1"
                max="15"
                required
              />
            </label>
            <label className="block">
              <input
                className="w-full px-6 py-7 text-[16px] md:text-lg tracking-[2%] border border-solid border-white placeholder:text-white"
                placeholder="Number of Guests"
                type="number"
                name="guests"
                min="1"
                required
              />
            </label>
          </div>
          <div className="flex w-full flex-col gap-4 md:flex-row md:gap-4">
            <label className="flex w-full flex-col gap-1">
              <input
                className="w-full px-6 py-7 text-[16px] md:text-lg tracking-[2%] border border-solid border-white scheme-dark"
                type="date"
                name="date"
                required
              />
            </label>
            <label className="flex w-full flex-col gap-1">
              <input
                className="w-full px-6 py-7 text-[16px] md:text-lg tracking-[2%] border border-solid border-white placeholder:text-white"
                placeholder="Your Contact Number"
                type="tel"
                name="phone"
                required
              />
            </label>
          </div>
          <label className="flex w-full flex-col gap-1">
            <textarea
              className="h-40 w-full resize-none px-6 py-7 text-[16px] md:text-lg tracking-[2%] text-left align-top text-white border border-solid border-white placeholder:text-white"
              name="comment"
              placeholder="Your Comment"
            />
          </label>
          <button
            type="submit"
            className="ml-auto cursor-pointer border-t-2 border-b-2 px-15 py-3 text-center text-lg font-medium tracking-[2%] hover:text-accent hover:border-accent transition-colors duration-300"
          >
            RESERVE
          </button>
        </form>
      </div>
    </section>
  );
}
