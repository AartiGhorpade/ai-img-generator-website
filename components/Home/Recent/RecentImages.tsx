"use client";
import React, { useEffect } from "react";
import SectionHeading from "../../Helper/SectionHeading";
import Buttons from "../../Helper/Buttons";

const RecentImages = () => {
  const [recent, setRecent] = React.useState<string[]>([]);
  const [sliceIndex, setSliceIndex] = React.useState(6);

  useEffect(() => {
    const recentsFromStorage = localStorage.getItem("recents");
    if (recentsFromStorage) {
      setRecent(JSON.parse(recentsFromStorage));
    }
  }, []);

  const sliceRecent = recent.slice(0, sliceIndex);

  const handleViewMore = () => {
    setSliceIndex((prev) => prev + 6);
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-10">
        <SectionHeading heading="Recently Generated Images" />
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5 py-4">
          {recent.length === 0 ? (
            <p className="text-slate-400">No recent images found.</p>
          ) : (
            sliceRecent.map((img, index) => (
              <div key={index} className="min-w-[200px]">
                <img
                  src={img}
                  alt={`Recent Image ${index + 1}`}
                  className="w-full h-auto rounded-lg shadow-md"
                  loading="lazy"
                />
              </div>
            ))
          )}
        </div>

        {recent.length > sliceIndex && (
          <div className="flex justify-center mt-6">
            <Buttons name="View More" onClick={handleViewMore} />
          </div>
        )}
      </div>
    </>
  );
};

export default RecentImages;
