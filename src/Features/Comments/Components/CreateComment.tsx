import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { toast } from "react-toastify";
import type { FormEvent } from "react";
import addComment from "../apis/add-comment.api";

export default function CreateComment({ id }: { id: string }) {
  const query = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: addComment,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["feed"] });
      query.invalidateQueries({ queryKey: ["comments", id] });
      toast.success("comment created successfuly");
      cancel();
    },
    onError: () => {
      toast.error("something went wrong");
      cancel();
    },
  });
  const [img, setImg] = useState<File | null>(null);
  const [imgPrev, setPrev] = useState<string>("");
  const content = useRef<HTMLTextAreaElement | null>(null);

  /////////////
  function getImage(e: React.ChangeEvent<HTMLInputElement>) {
    const imgFile = e.target.files?.[0];
    if (!imgFile) return;
    setImg(imgFile);
    setPrev(URL.createObjectURL(imgFile));
    e.target.value = "";
  }
  function closeImage() {
    setImg(null);
    setPrev("");
  }
  function cancel() {
    closeImage();
    if (content.current) content.current.value = "";
  }
  //////////////
  function getData(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData();
    if (content.current) formData.append("content", content.current.value);
    if (img) formData.append("image", img);

    mutate({ id, formData });
  }

  return (
    <div className="flex mx-auto items-center justify-center bg-slate-100 rounded-xl">
      <form onSubmit={getData} className="w-full max-w-xl rounded-lg px-4 pt-1">
        <div className="flex flex-wrap -mx-3">
          <h2 className=" pt-2 text-gray-800 text-xs font-bold">
            Add a new comment
          </h2>
          <div className="w-full md:w-full mt-2">
            <textarea
              ref={content}
              className="bg-gray-100 rounded border border-gray-400 leading-normal resize-none w-full h-10 py-1 px-3 font-medium placeholder-slate-400 placeholder:text-xs focus:outline-none focus:bg-white"
              name="body"
              placeholder="Type Your Comment"
              required
              defaultValue={""}
            />
          </div>
          <div className="icons flex text-gray-500 m-2">
            {imgPrev && (
              <div className="relative w-full">
                <img src={imgPrev} className="w-full max-h-70 object-contain" />
                <button
                  onClick={closeImage}
                  className="absolute top-5 left-5 cursor-pointer"
                >
                  X
                </button>
              </div>
            )}
            <input
              type="file"
              id={`file-${id}`}
              className="hidden"
              onChange={getImage}
            />
            <label htmlFor={`file-${id}`}>
              <svg
                className="mr-2 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                />
              </svg>
            </label>
          </div>
          <div className="w-full md:w-full flex items-start px-3">
            <div className="-mr-1 flex justify-end w-full mb-3">
              <input
                type="submit"
                className="bg-white text-gray-700 font-bold py-1 px-2 border border-gray-400 rounded-lg text-xs mr-1 hover:bg-gray-100 cursor-pointer"
                defaultValue={`${isPending ? "Posting..." : "Post Comment"}`}
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
