import { getFeed } from "./api/feed.api";
import FeedItem from "./Components/FeedItem";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { LuLogs } from "react-icons/lu";
import { MdLibraryBooks } from "react-icons/md";
import { RiGroupFill } from "react-icons/ri";
import { FaRegBookmark, FaSpinner } from "react-icons/fa";
import { FaUserFriends } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { TextInput } from "flowbite-react";
import { AiOutlineUserAdd } from "react-icons/ai";
import { useQuery } from "@tanstack/react-query";
import CreatePost from "../Posts/CreatePost";
// {children}:{children:React.ReactElement}
export default function Feed() {
  // const token = localStorage.getItem('uesrToken')
  const { data, isLoading, error, isError } = useQuery({
    queryKey: ["feed"],
    queryFn: getFeed,
    // refetchOnMount: false,
    // refetchOnWindowFocus: false,
    refetchInterval: 3000,

    // enabled: !!token
  });

  const posts = data?.data.posts;

  

  return (
    <div className="grid gap-4 xl:grid-cols-[240px_minmax(0,1fr)_300px]">
      <div className="hidden h-fit space-y-3 xl:sticky xl:top-21 xl:block">
        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <Link
            to={"#"}
            className="flex w-full items-center gap-3 rounded-xl text-slate-600 hover:bg-slate-100 px-3 py-2 text-left text-sm font-bold transition focus:bg-[#e7f3ff] focus:text-[#1877f2]"
          >
            <LuLogs />
            Feed
          </Link>
          <Link
            to={"/myposts"}
            className="flex w-full items-center gap-3 rounded-xl text-slate-600 hover:bg-slate-100 px-3 py-2 text-left text-sm font-bold transition focus:bg-[#e7f3ff] focus:text-[#1877f2]"
          >
            <MdLibraryBooks />
            My Posts
          </Link>
          <Link
            to={"#"}
            className="flex w-full items-center gap-3 rounded-xl text-slate-600 hover:bg-slate-100 px-3 py-2 text-left text-sm font-bold transition focus:bg-[#e7f3ff] focus:-[#1877f2]"
          >
            <RiGroupFill />
            Community
          </Link>
          <Link
            to={"#"}
            className="flex w-full items-center gap-3 rounded-xl text-slate-600 hover:bg-slate-100 px-3 py-2 text-left text-sm font-bold transition focus:bg-[#e7f3ff] focus:text-[#1877f2]"
          >
            <FaRegBookmark />
            Saved
          </Link>
        </div>
      </div>

      <div className="space-y-4">
        {/* {children} */}
        <CreatePost />
        {isLoading && (
          <FaSpinner className="animate-spin mx-auto my-50 w-full" />
        )}
        {isError && toast.error(error.message)}
        {posts?.map((post) => (
          <FeedItem key={post._id} post={post}></FeedItem>
        ))}
      </div>
      <div className="hidden h-fit space-y-3 xl:sticky xl:top-21 xl:block">
        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FaUserFriends />
              <h3 className="text-base font-extrabold text-slate-900">
                Suggested Friends
              </h3>
            </div>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">
              5
            </span>
          </div>
          <div className="mb-3">
            <label className="relative block">
              <TextInput
                icon={CiSearch}
                theme={{
                  field: {
                    input: {
                      colors: {
                        gray: " bg-slate-50! text-gray-900! border-slate-300!",
                      },
                    },
                  },
                }}
                id="name"
                type="text"
                shadow
              />
            </label>
          </div>
          <div className="space-y-3">
            <div className="rounded-xl border border-slate-200 p-2.5">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  className="flex min-w-0 items-center gap-2 rounded-lg px-1 py-1 text-left transition hover:bg-slate-50"
                >
                  <img
                    alt="Ahmed Abd Al-Muti"
                    className="h-10 w-10 rounded-full object-cover"
                    src="https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/1775310477363-9f97d1ff-699a-4b66-a04f-bd6dee14d2b7-496835614_1859398661547861_5183785968671576388_n.webp"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900 hover:underline">
                      Ahmed Abd Al-Muti
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      @ahmedmutti
                    </p>
                  </div>
                </button>

                <button className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-60 bg-[#e7f3ff] text-[#1877f2] hover:bg-[#d8ebff]">
                  <AiOutlineUserAdd />
                  Follow
                </button>
              </div>
              <div className="mt-2 flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                <span className="rounded-full bg-slate-100 px-2 py-0.5">
                  639 followers
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 p-2.5">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  className="flex min-w-0 items-center gap-2 rounded-lg px-1 py-1 text-left transition hover:bg-slate-50"
                >
                  <img
                    alt="Ahmed Abd Al-Muti"
                    className="h-10 w-10 rounded-full object-cover"
                    src="https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/1775310477363-9f97d1ff-699a-4b66-a04f-bd6dee14d2b7-496835614_1859398661547861_5183785968671576388_n.webp"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900 hover:underline">
                      Ahmed Abd Al-Muti
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      @ahmedmutti
                    </p>
                  </div>
                </button>

                <button className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-60 bg-[#e7f3ff] text-[#1877f2] hover:bg-[#d8ebff]">
                  <AiOutlineUserAdd />
                  Follow
                </button>
              </div>
              <div className="mt-2 flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                <span className="rounded-full bg-slate-100 px-2 py-0.5">
                  639 followers
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 p-2.5">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  className="flex min-w-0 items-center gap-2 rounded-lg px-1 py-1 text-left transition hover:bg-slate-50"
                >
                  <img
                    alt="Ahmed Abd Al-Muti"
                    className="h-10 w-10 rounded-full object-cover"
                    src="https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/1775310477363-9f97d1ff-699a-4b66-a04f-bd6dee14d2b7-496835614_1859398661547861_5183785968671576388_n.webp"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900 hover:underline">
                      Ahmed Abd Al-Muti
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      @ahmedmutti
                    </p>
                  </div>
                </button>

                <button className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-60 bg-[#e7f3ff] text-[#1877f2] hover:bg-[#d8ebff]">
                  <AiOutlineUserAdd />
                  Follow
                </button>
              </div>
              <div className="mt-2 flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                <span className="rounded-full bg-slate-100 px-2 py-0.5">
                  639 followers
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 p-2.5">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  className="flex min-w-0 items-center gap-2 rounded-lg px-1 py-1 text-left transition hover:bg-slate-50"
                >
                  <img
                    alt="Ahmed Abd Al-Muti"
                    className="h-10 w-10 rounded-full object-cover"
                    src="https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/1775310477363-9f97d1ff-699a-4b66-a04f-bd6dee14d2b7-496835614_1859398661547861_5183785968671576388_n.webp"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900 hover:underline">
                      Ahmed Abd Al-Muti
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      @ahmedmutti
                    </p>
                  </div>
                </button>

                <button className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-60 bg-[#e7f3ff] text-[#1877f2] hover:bg-[#d8ebff]">
                  <AiOutlineUserAdd />
                  Follow
                </button>
              </div>
              <div className="mt-2 flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                <span className="rounded-full bg-slate-100 px-2 py-0.5">
                  639 followers
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 p-2.5">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  className="flex min-w-0 items-center gap-2 rounded-lg px-1 py-1 text-left transition hover:bg-slate-50"
                >
                  <img
                    alt="Ahmed Abd Al-Muti"
                    className="h-10 w-10 rounded-full object-cover"
                    src="https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/1775310477363-9f97d1ff-699a-4b66-a04f-bd6dee14d2b7-496835614_1859398661547861_5183785968671576388_n.webp"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900 hover:underline">
                      Ahmed Abd Al-Muti
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      @ahmedmutti
                    </p>
                  </div>
                </button>

                <button className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-60 bg-[#e7f3ff] text-[#1877f2] hover:bg-[#d8ebff]">
                  <AiOutlineUserAdd />
                  Follow
                </button>
              </div>
              <div className="mt-2 flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                <span className="rounded-full bg-slate-100 px-2 py-0.5">
                  639 followers
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 p-2.5">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  className="flex min-w-0 items-center gap-2 rounded-lg px-1 py-1 text-left transition hover:bg-slate-50"
                >
                  <img
                    alt="Ahmed Abd Al-Muti"
                    className="h-10 w-10 rounded-full object-cover"
                    src="https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/1775310477363-9f97d1ff-699a-4b66-a04f-bd6dee14d2b7-496835614_1859398661547861_5183785968671576388_n.webp"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900 hover:underline">
                      Ahmed Abd Al-Muti
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      @ahmedmutti
                    </p>
                  </div>
                </button>

                <button className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-60 bg-[#e7f3ff] text-[#1877f2] hover:bg-[#d8ebff]">
                  <AiOutlineUserAdd />
                  Follow
                </button>
              </div>
              <div className="mt-2 flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                <span className="rounded-full bg-slate-100 px-2 py-0.5">
                  639 followers
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 p-2.5">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  className="flex min-w-0 items-center gap-2 rounded-lg px-1 py-1 text-left transition hover:bg-slate-50"
                >
                  <img
                    alt="Ahmed Abd Al-Muti"
                    className="h-10 w-10 rounded-full object-cover"
                    src="https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/1775310477363-9f97d1ff-699a-4b66-a04f-bd6dee14d2b7-496835614_1859398661547861_5183785968671576388_n.webp"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900 hover:underline">
                      Ahmed Abd Al-Muti
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      @ahmedmutti
                    </p>
                  </div>
                </button>

                <button className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-60 bg-[#e7f3ff] text-[#1877f2] hover:bg-[#d8ebff]">
                  <AiOutlineUserAdd />
                  Follow
                </button>
              </div>
              <div className="mt-2 flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                <span className="rounded-full bg-slate-100 px-2 py-0.5">
                  639 followers
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

{
  /* {isLoading && <FaSpinner className="animate-spin mx-auto my-50 w-full"/>}
        {posts?.map((post) => (
          <FeedItem key={post._id} post={post}></FeedItem>
        ))} */
}

// const [posts, setPosts] = useState<Post[] | null>(null);
// const [isLoading, setLoading] = useState<boolean>(false);

// async function getFeeed() {
//   setLoading(true);
//   try {
//     const payload = await getFeed();
//     setPosts(payload?.data?.posts);
//   } catch (error: any) {
//     toast(error.response.data.message);
//   } finally {
//     setLoading(false);
//   }
// }

// useEffect(() => {
//   getFeeed();
// }, []);
