import { useMutation, useQuery } from "@tanstack/react-query";
import { dateFormatter } from "../../../Utilities/date-foramtter";
import CreateComment from "../../Comments/Components/CreateComment";
import type { Post } from "../api/Interfaces/feed.interface";
import getComments from "../../Comments/apis/comments.api";
import CommentItem from "../../Comments/Components/CommentItem";
import type { Comment } from "../../Comments/Interfaces/comment-res.interface";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import DecodeToken from "../../../Utilities/jwtDecode";
import DropDownCom from "../../Comments/Components/DropDownCom";
import { likePost } from "../../Posts/api/like-post.api";

export default function FeedItem({ post }: { post: Post }) {
  const [viewAll, setView] = useState<boolean>(false);
  const [showComment, setShow] = useState<boolean>(false);
  const navigate = useNavigate();
  const { data } = useQuery({
    queryKey: ["comments", post._id],
    queryFn: () => getComments(post._id),
    select(data) {
      return data?.data.comments;
    },
  });
  const { mutate, data: likedData } = useMutation({
    mutationKey: ["feed", post._id],
    mutationFn: () => likePost(post._id),
  });

  function toggleView() {
    setView(!viewAll);
  }
  function toggleShow() {
    setShow(!showComment);
  }
  function like() {
    mutate();
  }

  const commentsArr: Comment[] = data || [];

  function topComments() {
    return (
      [...commentsArr].sort((a, b) => b.likes.length - a.likes.length) ||
      [...commentsArr].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
    );
  }

  function navigateToProfile() {
    navigate(`/profile/${post.user._id}`);
  }

  return (
    <div className="rounded-2xl border my-4 border-slate-200 bg-white p-4 shadow-sm">
      <div className="p-4">
        {/* Post Header */}
        <div className="flex justify-between items-start mb-3">
          <div
            onClick={navigateToProfile}
            className="flex items-center space-x-3"
          >
            <img
              className="w-12 h-12 rounded-full object-cover shrink"
              src={post.user.photo}
              alt="User Avatar"
            />
            <div className="text-sm min-w-0">
              <a
                href="#"
                className="font-semibold text-primary hover:underline hover:text-blue-700 dark:hover:text-blue-400"
              >
                {post.user.name}
              </a>
              <p className="text-xs text-secondary flex items-center">
                {dateFormatter(post.createdAt)} • {post.isShare} •
                <svg
                  className="w-3 h-3 text-secondary"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M0 8a8 8 0 1 0 16 0A8 8 0 0 0 0 8zm8-6.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM6 8a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V8zm5.472.088a1.144 1.144 0 0 0-1.944-.972 1.144 1.144 0 1 0 1.944.972zM4.5 7a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
                </svg>
              </p>
            </div>
          </div>
          {post?.user._id === DecodeToken() && <DropDownCom id={post._id} />}
        </div>
        {/* Post Content */}

        <div className="text-sm text-primary mb-3 wrap-break">
          <Link to={`/postdetails/${post._id}`}>{post.body}</Link>
        </div>
        {/* Media (Optional - Example Image) */}
        {post.image && (
          <div className="mb-3 -mx-4 sm:mx-0 sm:rounded-lg">
            <img
              src={post.image}
              className="w-full object-center h-75 object-cover"
            />
          </div>
        )}
        {/* Engagement Stats */}
        <div className="flex items-center justify-between text-xs text-secondary mb-2"></div>
        {/* Action Bar */}
        <div className="border-t linkedin-border pt-2 flex  text-sm font-medium text-gray-600 dark:text-gray-300">
          <button
            aria-label="Like"
            className="flex items-center space-x-1.5 hover:bg-gray-100 p-2 rounded w-50 justify-center transition-colors duration-150 cursor-pointer"
            onClick={like}
          >
            {likedData?.data?.liked ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="#1877F2"
                stroke="#1877F2"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z" />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <path
                  xmlns="http://www.w3.org/2000/svg"
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M19.1959 6.98709C17.5699 4.89134 14.3061 5.24282 13.1635 7.63669C12.6965 8.61527 11.3035 8.61527 10.8365 7.63669C9.69394 5.24282 6.43011 4.89135 4.8041 6.98709L4.49475 7.38581C3.08665 9.2007 3.28996 11.7888 4.96418 13.3616L11.9168 19.8928C11.9479 19.922 11.9753 19.9477 12 19.9708C12.0247 19.9477 12.0521 19.922 12.0832 19.8928L19.0358 13.3616C20.71 11.7888 20.9133 9.2007 19.5052 7.38581L19.1959 6.98709ZM12 6.62866C13.7697 3.5573 18.1553 3.19885 20.381 6.06759L20.6904 6.46631C22.5728 8.89249 22.301 12.3524 20.0628 14.4548L13.0927 21.0026C12.9885 21.1005 12.8747 21.2075 12.7673 21.2902C12.6438 21.3853 12.4712 21.4954 12.2407 21.5406C12.0818 21.5718 11.9182 21.5718 11.7593 21.5406C11.5288 21.4954 11.3562 21.3853 11.2327 21.2902C11.1253 21.2075 11.0115 21.1005 10.9073 21.0026L3.93717 14.4548C1.69903 12.3524 1.42724 8.8925 3.30962 6.46632L3.61898 6.06759C5.84473 3.19885 10.2303 3.55729 12 6.62866Z"
                  fill="#000000"
                />
              </svg>
            )}
            <span>{post.likesCount} Like</span>
          </button>
          <button
            onClick={toggleShow}
            aria-label="Comment"
            className="flex items-center space-x-1.5 hover:bg-gray-100 p-2 rounded w-50 cursor-pointer justify-center transition-colors duration-150"
          >
            <svg
              className="w-5 h-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
              />
            </svg>
            <span>{post.commentsCount} Comment</span>
          </button>
        </div>

        {!viewAll
          ? topComments()
              ?.slice(0, 3)
              .map((comment) => <CommentItem comment={comment} />)
          : commentsArr?.map((comment) => <CommentItem comment={comment} />)}

        {showComment && (
          <>
            {post.commentsCount > 0 && (
              <p
                className="text-blue-500 font-bold my-3 text-xs cursor-pointer px-2"
                onClick={toggleView}
              >
                View all comments
              </p>
            )}
            <CreateComment id={post._id} />
          </>
        )}
      </div>
    </div>
  );
}
