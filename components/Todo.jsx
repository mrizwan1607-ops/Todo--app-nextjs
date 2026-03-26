"use client";

import React, { useEffect, useState, useRef } from 'react';
import Todoitems from './Todoitems';

const Todo = () => {
  const [todoList, setTodoList] = useState([]);
  const inputRef = useRef();

  // Load from localStorage (client only)
  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) setTodoList(JSON.parse(saved));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoList));
  }, [todoList]);

  const add = () => {
    const inputText = inputRef.current.value.trim();
    if (!inputText) return;

    const newTodo = {
      id: Date.now(),
      text: inputText,
      isComplete: false,
    };

    setTodoList((prev) => [...prev, newTodo]);
    inputRef.current.value = "";
  };

  const deleteTodo = (id) => {
    setTodoList((prev) => prev.filter((todo) => todo.id !== id));
  };

  const toggle = (id) => {
    setTodoList((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, isComplete: !todo.isComplete }
          : todo
      )
    );
  };

  return (
    <div className="bg-white place-self-center w-11/12 max-w-md flex flex-col p-7 min-h-[550px] rounded-xl">

      {/* Title */}
      <div className="flex items-center mt-7 gap-2">
        <img className="w-12" src="/icon.png" alt="icon" />
        <h1 className="text-3xl font-semibold text-black">To-do-List</h1>
      </div>

      {/* Input */}
      <div className="flex items-center my-7 bg-gray-200 rounded-full">
        <input
          ref={inputRef}
          className="bg-transparent border-0 outline-none flex-1 h-14 pl-6 text-black"
          type="text"
          placeholder="Add your task"
        />
        <button
          onClick={add}
          className="rounded-full bg-orange-600 w-32 h-14 text-white"
        >
          ADD
        </button>
      </div>

      {/* List */}
      <div>
        {todoList.map((item) => (
          <Todoitems
            key={item.id}
            {...item}
            deleteTodo={deleteTodo}
            toggle={toggle}
          />
        ))}
      </div>
    </div>
  );
};

export default Todo;