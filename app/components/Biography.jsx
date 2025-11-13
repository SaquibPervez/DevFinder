import Image from "next/image";
import { MdLocationPin } from "react-icons/md";
import { FaTwitter } from "react-icons/fa";
import { IoMdLink } from "react-icons/io";
import { LuBuilding2 } from "react-icons/lu";
const Biography = ({ data }) => {
  const joinDate = new Date(data.created_at).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <section className="p-6 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm transition-colors duration-300 max-w-3xl mx-auto">
      <div className="flex flex-col sm:flex-row gap-6">
        {/* Avatar */}
        <div className=" grid grid-cols-3 gap-4 sm:block shrink-0">
          <div>
            <Image
              src={data.avatar_url}
              alt={data.name}
              width={120}
              height={120}
              className="w-20 h-20 sm:w-32 sm:h-32 rounded-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-2 col-span-2 sm:flex-row sm:justify-between items-start sm:items-center my-4 sm:hidden">
            <h2 className="sm:text-2xl font-semibold text-gray-900 dark:text-gray-100">
              {data.name || data.login}
            </h2>
            <span className="text-sm text-gray-500 dark:text-gray-300">
              Joined {joinDate}
            </span>
          </div>
        </div>
        <div className="flex-1">
          <div className="sm:flex sm:justify-between items-start sm:items-center my-4 hidden">
            <h2 className="sm:text-2xl font-semibold text-gray-900 dark:text-gray-100">
              {data.name || data.login}
            </h2>
            <span className="text-sm text-gray-700 dark:text-gray-300">
              Joined {joinDate}
            </span>
          </div>
          <p className="sm:my-8 text-sm sm:text-base text-gray-700 dark:text-gray-300">
            {data.bio || "This user has no bio."}
          </p>

          <div className="grid grid-cols-3 gap-4 bg-gray-300 dark:bg-gray-700 p-4 rounded-lg my-4">
            <div>
              <p className="text-xs sm:text-base text-gray-700 dark:text-gray-300">
                Repos
              </p>
              <p className="font-bold text-gray-800 dark:text-white text-xl sm:text-2xl">
                {data.public_repos}
              </p>
            </div>
            <div>
              <p className="text-xs sm:text-base text-gray-700 dark:text-gray-300">
                Followers
              </p>
              <p className="font-bold text-gray-800 dark:text-white text-xl sm:text-2xl">
                {data.followers}
              </p>
            </div>
            <div>
              <p className="text-xs sm:text-base text-gray-700 dark:text-gray-300">
                Following
              </p>
              <p className="font-bold text-gray-800 dark:text-white text-xl sm:text-2xl">
                {data.following}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 sm:mt-8 text-gray-700 dark:text-gray-300 sm:text-base text-sm">
            <div className="flex items-center gap-3">
              <MdLocationPin className="text-gray-700 dark:text-gray-100" />
              <span>{data.location || "Not available"}</span>
            </div>
            <div className="flex items-center gap-3">
              <FaTwitter className="text-gray-700 dark:text-gray-100" />
              <span>{data.twitter_username || "Not available"}</span>
            </div>
            <div className="flex items-center gap-3">
              <IoMdLink className="text-gray-700 dark:text-gray-100 text-sm sm:text-base" />
              <a
                href={data.blog || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {data.blog || "Not available"}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <LuBuilding2 className="text-gray-700 dark:text-gray-100" />
              <span>{data.company || "Not available"}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Biography;
