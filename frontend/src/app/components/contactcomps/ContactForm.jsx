"use client";

import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

const ContactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long"),
  email: z.string().email("Invalid email address"),
  content: z.string().min(5, "Message must be at least 5 characters long"),
});

const ContactForm = () => {
  // AI: Vejledning til brug af state til at styre visning af modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(ContactFormSchema),
  });

  // AI: Vejledning til POST-request, samt hjælp til opsætning af new Date()
  const onSubmit = async (data) => {
    console.log(data);
    let messageData = { ...data, date: new Date().toISOString() };
    setSubmitError(false);
    const response = await fetch("https://night-club-api-2026-dqsb.onrender.com/contact_messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(messageData),
    });

    if (!response.ok) {
      console.error("Failed to send message");
      setSubmitError(true);
      return;
    }
    // AI: Vejledning til at vise modal efter afsendelse af besked og nulstille formularen
    setIsModalOpen(true);
    reset();
  };

  return (
    <section className="flex flex-col items-center bg-black py-20">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col text-lg gap-6 w-full max-w-[80%] md:max-w-150">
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
          placeholder="Your Message"
          {...register("content")}
          required
          className="border border-solid border-white placeholder:text-white px-6 py-7 min-h-80"
        ></textarea>
        {errors.content && <p className="text-red-500">{errors.content.message}</p>}
        <button
          type="submit"
          className="font-medium border-t-2 border-b-2 cursor-pointer self-end px-15 py-3 hover:text-accent hover:border-accent transition-colors duration-300"
        >
          SEND
        </button>
        {submitError && <p className="text-red-500 mt-4">Failed to send message. Please try again later.</p>}
      </form>
      {/* AI: Hjælp til opsætning af modal med conditional rendering */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="flex flex-col bg-black border border-solid border-white text-white p-6">
            <h2 className="text-xl font-bold mb-4">Message Sent!</h2>
            <p>Your message has been sent successfully.</p>
            <button
              onClick={() => setIsModalOpen(false)}
              className="text-lg font-medium border-t-2 border-b-2 cursor-pointer self-end px-8 py-3 hover:text-accent hover:border-accent transition-colors duration-300 mt-8"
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
