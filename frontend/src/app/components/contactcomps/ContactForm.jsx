"use client";

import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

const ContactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long"),
  email: z.string().email("Invalid email address"),
  comment: z.string().min(5, "Comment must be at least 5 characters long"),
});

const ContactForm = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(ContactFormSchema),
  });

  const onSubmit = (data) => {
    console.log(data);
    setIsModalOpen(true);
  };

  return (
    <section className="flex flex-col items-center bg-black py-20">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col text-white text-[18px] gap-6 w-full max-w-150">
        <input
          type="text"
          placeholder="Your Name"
          {...register("name")}
          required
          className="border border-solid border-white placeholder:text-white px-6 py-7"
        />
        {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        <input
          type="email"
          placeholder="Your Email"
          {...register("email")}
          required
          className="border border-solid border-white placeholder:text-white px-6 py-7"
        />
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}
        <textarea
          placeholder="Your Comment"
          {...register("comment")}
          required
          className="border border-solid border-white placeholder:text-white px-6 py-7 min-h-80"
        ></textarea>
        {errors.comment && <p className="text-red-500">{errors.comment.message}</p>}
        <button type="submit" className="font-medium border-t-2 border-b-2 cursor-pointer self-end px-15 py-3 active:text-[#FF2A70]">
          SEND
        </button>
      </form>
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="flex flex-col bg-black border border-solid border-white text-white p-6">
            <h2 className="text-xl font-bold mb-4">Message Sent!</h2>
            <p>Your message has been sent successfully.</p>
            <button
              onClick={() => setIsModalOpen(false)}
              className="font-medium border-t-2 border-b-2 cursor-pointer self-end px-8 py-3 active:text-[#FF2A70] mt-8"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ContactForm;
