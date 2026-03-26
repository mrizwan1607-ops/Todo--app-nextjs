"use client";

import React from 'react';

const Todoitems = ({ text, id, isComplete, deleteTodo, toggle }) => {
  return (
    <div className="flex items-center my-3 gap-3">

      <div
        onClick={() => toggle(id)}
        className="flex flex-1 items-center cursor-pointer"
      >
        <img
          src={isComplete ? "/checked.png" : "/unchecked.png"}
          alt="status"
          className="w-7"
        />

        <p
          className={`ml-4 text-[17px] ${
            isComplete
              ? "line-through text-gray-600"
              : "text-slate-700"
          }`}
        >
          {text}
        </p>
      </div>

      <img
        onClick={() => deleteTodo(id)}
        src="/delete.png"
        alt="delete"
        className="w-12 cursor-pointer"
      />
    </div>
  );
};

export default Todoitems;