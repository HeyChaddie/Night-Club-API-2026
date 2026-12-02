import Form from "next/form";
import Link from "next/link";

const Commentbox = () => {
  return (
    <div className="text-white flex flex-col gap-4">
      <Form className="flex flex-col gap-4">
        <input name="commentname" type="text" placeholder="Your Name" className="border border-white p-4 placeholder:text-white"></input>
        <input name="commentmail" type="email" placeholder="Your Email" className="border border-white p-4 placeholder:text-white"></input>
        <textarea name="comment" placeholder="Your Comment" className="border border-white p-4 h-60 placeholder:text-white"></textarea>
      </Form>

      <Link href="/" className="flex self-end">
        <h3 className="w-45 lg:w-40 lg:p-3 p-5 flex justify-center text-white text-[20px] lg:text-[16px] font-medium border-t-4 lg:border-t-2 border-b-4 lg:border-b-2 border-white hover:text-accent hover:border-accent transition-colors duration-300">
          SUBMIT
        </h3>
      </Link>
    </div>
  );
};

export default Commentbox;
