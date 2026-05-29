import React from "react";

type props = {
  heading: string;
};

const SectionHeading = ({
  heading,
  className,
}: props & { className?: string }) => {
  return (
    <div>
      <h2 className={`text-4xl font-bold mb-6 ${className || ""}`}>
        {heading}
      </h2>
    </div>
  );
};

export default SectionHeading;
