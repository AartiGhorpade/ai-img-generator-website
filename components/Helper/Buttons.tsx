import React from "react";

type props = {
  name: string;
  onClick: () => void;
};

const Buttons = ({ name, onClick }: props) => {
  return (
    <button
      className="my-4 px-4 py-2 rounded-sm text-black font-bold cursor-pointer bg-gradient-to-r from-amber-300 via-cyan-400 to-emerald-400"
      onClick={onClick}
    >
      {name}
    </button>
  );
};

export default Buttons;
