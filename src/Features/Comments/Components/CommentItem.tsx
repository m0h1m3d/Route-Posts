import { dateFormatter } from "../../../Utilities/date-foramtter";
import type { Comment } from "../Interfaces/comment.interface";

export default function CommentItem({ comment }: { comment: Comment }) {
  return (
    <div className="bg-slate-100 px-2 py-0.5 mb-2 rounded-xl my-1">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center space-x-3 ">
          <img
            className="w-5 h-5 rounded-full object-cover shrink"
            src={comment.commentCreator.photo}
            alt="User Avatar"
          />
          <div className="text-2xs min-w-0">
            <a
              href="#"
              className="font-semibold text-primary hover:underline hover:text-blue-700 dark:hover:text-blue-400"
            >
              {comment.commentCreator.name}
            </a>
            <p className="text-2xs text-slate-500 flex items-center">
              {dateFormatter(comment.createdAt)}
            </p>
          </div>
        </div>
        <button
          aria-label="More options"
          className="text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full p-1.5 -mt-1 -mr-1.5"
        >
          <svg
            className="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
          </svg>
        </button>
      </div>
      {/* Post Content */}
      <div className="text-sm text-primary mb-3 wrap-break">
        {comment.content}
      </div>
      {comment.image && (
        <div className="mb-3 -mx-4 sm:mx-0 sm:rounded-lg overflow-hidden">
          <img
            src={comment.image}
            className="w-full object-center h-75 object-cover"
          />
        </div>
      )}
    </div>
  );
}
