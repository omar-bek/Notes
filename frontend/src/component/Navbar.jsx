import React from "react";
import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <div className="bg-base-300 border-b border-base-content/10">
      <div className="mx-auto max-w-6xl p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary font-mono tracking-tight ">
            ThinkBoard
          </h1>
          <div className="flex items-center gap-4">
            <Link to={"/create"} className=" rounded-3xl btn btn-primary">
              <span>New Note</span>
            </Link>
            {/* <PlusIcon className="size-5" /> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
