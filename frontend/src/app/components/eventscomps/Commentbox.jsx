import Form from "next/form";
import Link from "next/link";

const Commentbox = () => {
  return (
    <div className="text-white flex flex-col gap-4">
      <Form className="flex flex-col gap-4">
        <input
          name="commentname"
          type="text"
          placeholder="Your name here..."
          className="border border-white p-4 text-white"
        ></input>
        <input
          name="commentmail"
          type="email"
          placeholder="yourmailhere@mail.com"
          className="border border-white p-4 text-white"
        ></input>
        <textarea name="comment" placeholder="Comment" className="border border-white p-4 h-60 text-white"></textarea>
      </Form>

      <Link href="/" className="flex self-end">
        <h3 className="w-45 lg:w-40 lg:p-3 p-5 flex justify-center text-white text-[20px] lg:text-[16px] font-bold border-t-4 lg:border-t-2 border-b-4 lg:border-b-2 border-white">
          SUBMIT
        </h3>
      </Link>
    </div>
  );
};

export default Commentbox;
