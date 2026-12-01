"use client";

import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const ContactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long"),
  email: z.string().email("Invalid email address"),
  comment: z.string().min(5, "Comment must be at least 5 characters long"),
});

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(ContactFormSchema),
  });

  const onSubmit = (data) => {
    console.log(data);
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
    </section>
  );
};

export default ContactForm;
