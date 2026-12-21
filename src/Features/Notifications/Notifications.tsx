import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getNotification } from "./API/get-notification.api";
import { getNotificationCount } from "./API/get-notifiy-count.api";
import { dateFormatter } from "../../Utilities/date-foramtter";
import { markAllRead, markNotifyRead } from "./API/mark-notify-read.api";

export default function Notifications() {
  const { data } = useQuery({
    queryKey: ["notify"],
    queryFn: getNotification,
  });
  const { data: dataCount } = useQuery({
    queryKey: ["notifyCount"],
    queryFn: getNotificationCount,
  });
  const q = useQueryClient();
  const { mutate: mutateOne } = useMutation({
    mutationFn: markNotifyRead,
    onSuccess: () => {
      q.invalidateQueries({ queryKey: ["notify"] });
      q.invalidateQueries({ queryKey: ["notifyCount"] });
    },
  });
  const { mutate: mutateAll } = useMutation({
    mutationFn: markAllRead,
    onSuccess: () => {
      q.invalidateQueries({ queryKey: ["notify"] });
      q.invalidateQueries({ queryKey: ["notifyCount"] });
    },
  });

  return (
    <div className="mx-auto max-w-7xl px-3 py-3.5">
      <main className="min-w-0">
        <section className="rounded-xl border border-slate-200 bg-white shadow-sm sm:rounded-2xl">
          <div className="border-b border-slate-200 p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
                  Notifications
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Realtime updates for likes, comments, shares, and follows.
                </p>
              </div>
              <button onClick={()=>mutateAll()} className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 disabled:opacity-60 cursor-pointer sm:w-auto">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={15}
                  height={15}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-check-check"
                  aria-hidden="true"
                >
                  <path d="M18 6 7 17l-5-5" />
                  <path d="m22 10-7.5 7.5L13 16" />
                </svg>
                Mark all as read
              </button>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:items-center">
              <button
                type="button"
                className="rounded-full px-4 py-1.5 text-sm font-bold transition bg-[#1877f2] text-white cursor-pointer"
              >
                All
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold transition bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
              >
                <span className="mr-0.5">Unread </span>
                <span>{dataCount?.data.unreadCount}</span>
              </button>
            </div>
          </div>
          <div className="space-y-2 p-3 sm:p-4">
            {data?.data.notifications.map((notification) => {
              return (
                <article className="group relative flex gap-3 rounded-xl border p-3 transition sm:rounded-2xl sm:p-4 border-slate-200 bg-white hover:bg-slate-50">
                  <div className="relative shrink-0">
                    <button type="button" className="block cursor-pointer">
                      <img
                        alt="Audit Runner"
                        className="h-11 w-11 rounded-full object-cover"
                        src={notification.actor.photo}
                      />
                    </button>
                    <span className="absolute -bottom-1 -right-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white ring-2 ring-white text-[#1877f2]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={15}
                        height={15}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-message-circle"
                        aria-hidden="true"
                      >
                        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
                      </svg>
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-1.5 sm:gap-2">
                      <p className="text-sm leading-6 text-slate-800">
                        <button
                          type="button"
                          className="font-extrabold hover:text-[#1877f2] hover:underline"
                        >
                          {notification.actor.name}
                        </button>{" "}
                        {notification.type === "comment"
                          ? "commented on your post"
                          : notification.type === "like"
                            ? "Liked your post"
                            : ""}
                      </p>
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <span className="text-xs font-semibold text-slate-500">
                          {dateFormatter(notification.createdAt)}
                        </span>
                      </div>
                    </div>
                    <p className="mt-0.5 text-sm text-slate-600">hh</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span
                        onClick={() => mutateOne(notification._id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 cursor-pointer bg-slate-100 p-1 rounded hover:bg-slate-200 transition-all"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={13}
                          height={13}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-check"
                          aria-hidden="true"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                        Mark as read
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
