import { useState } from "react";
import addPost from "./api/create-post.api";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function CreatePost() {
  const [body, setBody] = useState<string>("");
  const [image, setImage] = useState<File | null>(null);
  const [imgPrev, setImgPrev] = useState<string>("");
  const query = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: addPost,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["feed"] });
      toast.success("post created successfuly");
      cancelInput();
    },
    onError: () => {
      toast.error("something went wrong");
      cancelInput();
    },
  });

  function getBody(e: React.ChangeEvent<HTMLInputElement>) {
    setBody(e.target.value);
  }
  function getImage(e: React.ChangeEvent<HTMLInputElement>) {
    const imgFile = e.target.files?.[0];
    if (!imgFile) return;
    setImage(imgFile);
    setImgPrev(URL.createObjectURL(imgFile));
    e.target.value = "";
  }
  function closeImage() {
    setImgPrev("");
  }
  function cancelInput() {
    setImage(null);
    setImgPrev("");
    setBody("");
  }
  async function addPostHandler() {
    const formData = new FormData();
    formData.append("body", body);
    if (image) formData.append("image", image);
    mutate(formData);
  }
  return (
    <div>
      {/* component */}
      <div className="heading text-center font-bold text-2xl m-5 text-gray-800">
        New Post
      </div>
      <style
        dangerouslySetInnerHTML={{
          __html: "\n  body {background:white !important;}\n",
        }}
      />
      <div className="editor mx-auto w-10/12 flex flex-col text-gray-800 border border-gray-300 p-4 shadow-lg max-w-2xl rounded-2xl">
        <input
          className="title bg-gray-100 border border-gray-300 p-2 mb-4 outline-none rounded-xl"
          spellCheck="false"
          placeholder="Title"
          type="text"
          onChange={getBody}
          value={body}
        />

        {/* icons */}
        <div className="icons flex text-gray-500 m-2">
          <input type="file" id="file" className="hidden" onChange={getImage} />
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
          <label htmlFor="file">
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
        {/* buttons */}
        <div className="buttons flex">
          <div
            className="btn rounded-xl border border-gray-300 p-1 px-4 font-semibold    cursor-pointer text-gray-500 ml-auto"
            onClick={cancelInput}
          >
            Cancel
          </div>
          <div
            className="btn rounded-xl border border-indigo-500 p-1 px-4 font-semibold cursor-pointer text-gray-200 ml-2 bg-indigo-500"
            onClick={addPostHandler}
          >
            {isPending ? "Posting..." : "Post"}
          </div>
        </div>
      </div>
    </div>
  );
}
