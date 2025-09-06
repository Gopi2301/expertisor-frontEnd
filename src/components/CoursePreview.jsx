import { useState } from "react";
import { Lock, Eye } from "lucide-react";
import Heading from "./Heading";

const CoursePreview = ({lessons_data}) => {


  const [currentVideo, setCurrentVideo] = useState(lessons_data.lessons[0].videoId);

  return (
    <div className="bg-black text-white px-3 sm:px-14 lg:px-20 rounded-2xl overflow-hidden shadow-lg ">
      {/* Video Section */}

      <Heading head={lessons_data.head} highlights={lessons_data.highlights} p1={lessons_data.p1} p2={lessons_data.p2}/>

      <div className="bg-[#111] p-4 md:p-6 rounded-2xl mt-8">
      <div className="relative xl:h-[675px] aspect-video xl:aspect-auto" >
        <iframe
          className="w-full h-full rounded-lg"
          src={`https://www.youtube.com/embed/${currentVideo}?autoplay=1`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

      {/* Lessons List */}
      <div className=" mt-4">
        {lessons_data.lessons.map((lesson, index) => (
          <div
            key={index}
            className={`flex gap-2 items-center justify-between py-3   cursor-pointer ${
              lesson.preview ? "hover:bg-[#171717] rounded-lg " : "opacity-80"
            }`}
            onClick={() => {
              if (lesson.preview) setCurrentVideo(lesson.videoId);
            }}
          >
            <div className="flex items-center gap-3">
              <span className="w-5 h-5 flex items-center justify-center text-sm text-gray-400">
                {index + 1}
              </span>
              <p className="text-gray-200">{lesson.title}</p>
            </div>
            {lesson.preview ? (
              <span className="flex items-center text-yellow text-sm gap-1">
                {/* <Eye className="w-4 h-4" /> */}
                 Preview
              </span>
            ) : (
              <Lock className="w-4 h-4 text-gray-500" />
            )}
          </div>
        ))}
      </div>
      </div>
    </div>
  );
};

export default CoursePreview;
