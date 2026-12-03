"use client";

import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

const CommentFormSchema = z.object({
  commentname: z.string().min(2, "Name must be at least 2 characters long"),
  commentmail: z.string().email("Invalid email address"),
  comment: z.string().min(5, "Comment must be at least 5 characters long"),
});

const Commentbox = ({ eventId }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(CommentFormSchema),
  });

  const onSubmit = async (data) => {
    const commentData = {
      eventId: Number(eventId),
      name: data.commentname,
      content: data.comment,
      date: new Date().toISOString(),
    };

    setSubmitError(false);

    try {
      const response = await fetch("https://night-club-api-2026-dqsb.onrender.com/comments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(commentData),
      });

      if (!response.ok) {
        setSubmitError(true);
        return;
      }

      setIsModalOpen(true);
      reset();
    } catch (error) {
      console.error("Failed to send comment", error);
      setSubmitError(true);
    }
  };

  return (
    <div className="text-white flex flex-col gap-4">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <input
            {...register("commentname")}
            type="text"
            placeholder="Your Name"
            className="border border-white px-6 py-7 text-white w-full placeholder:text-white"
          />
          <input
            {...register("commentmail")}
            type="email"
            placeholder="Your Email"
            className="border border-white px-6 py-7 text-white w-full placeholder:text-white"
          />
        </div>

        <textarea
          {...register("comment")}
          placeholder="Your Comment"
          className="border border-white px-6 py-7 h-60 text-white placeholder:text-white"
        />
        {errors.commentname && <p className="text-pink-700 text-sm">{errors.commentname.message}</p>}
        {errors.commentmail && <p className="text-pink-700 text-sm">{errors.commentmail.message}</p>}
        {errors.comment && <p className="text-pink-700 text-sm">{errors.comment.message}</p>}

        <button
          type="submit"
          className="cursor-pointer self-end px-15 py-3 flex justify-center text-white text-lg font-medium border-t-2 border-b-2 border-white tracking-[2%] hover:text-accent hover:border-accent transition-colors duration-300"
        >
          SUBMIT
        </button>

        {submitError && <p className="text-red-500">Failed to send comment. Please try again later.</p>}
      </form>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="flex flex-col bg-black border border-white text-white p-6">
            <h2 className="text-xl font-bold mb-4">Comment Sent!</h2>

            <p>Your comment has been sent successfully.</p>

            <button
              onClick={() => setIsModalOpen(false)}
              className="font-medium border-t-2 border-b-2 cursor-pointer self-end px-8 py-3 active:text-accent mt-8"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Commentbox;
