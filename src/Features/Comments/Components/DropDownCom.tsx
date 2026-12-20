import { MdDeleteOutline } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import { CgOptions } from "react-icons/cg";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import deletePost from "../../Posts/api/delete-post.api";
import { toast } from "react-toastify";
import { FaSpinner } from "react-icons/fa";

export default function DropDownCom({ id }: { id: string }) {
  const query = useQueryClient();
  const [isOpen, setOpen] = useState<boolean>(false);
  const {isPending, mutate } = useMutation({
    mutationKey: ["feed", id],
    mutationFn: deletePost,
    onSuccess: () => {
      toast.error("post deleted");
      query.invalidateQueries({
        queryKey: ["feed"],
      });
      query.invalidateQueries({
        queryKey: ["postdetails", id],
      });
    },
  });

  function delPost() {
    mutate(id);
  }
  return (
    <>
      <div className="bg-gray-100 min-h-fit flex items-center justify-center">
        <div className="relative inline-block text-left">
          <button
            onClick={() => setOpen(!isOpen)}
            id="dropdown-button"
            className="inline-flex justify-center w-full px-2 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-blue-500 cursor-pointer"
          >
            <CgOptions />
          </button>
          {isOpen && (
            <div
              id="dropdown-menu"
              className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5"
            >
              <div
                className="py-2 p-2"
                role="menu"
                aria-orientation="vertical"
                aria-labelledby="dropdown-button"
              >
                <a
                  className="flex block rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 active:bg-blue-100 cursor-pointer gap-3 items-center"
                  role="menuitem"
                >
                  <CiEdit /> Edit
                </a>
                <a
                  className="flex block rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 active:bg-blue-100 cursor-pointer gap-3 items-center"
                  role="menuitem"
                  onClick={delPost}
                >
                  {isPending ? (
                    <FaSpinner className="animate-spin" />
                  ) : (
                    <MdDeleteOutline />
                  )}{" "}
                  Delete
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
