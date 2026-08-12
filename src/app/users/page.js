"use client";

import { useEffect, useState } from "react";

export default function Page() {
  const [users, setUsers] = useState([]);
  const [savedUsers, setSavedUsers] = useState([]);

  // 1. API-аас хэрэглэгч авах
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.___())
      .then((data) => {
        setUsers(___);
      });
  }, []);

  // 2. User хадгалах
  const handleSave = (user) => {
    const alreadySaved = savedUsers.some((savedUser) => savedUser.id === ___);

    if (alreadySaved) {
      return;
    }

    setSavedUsers([...___, user]);
  };

  // 3. User устгах
  const handleRemove = (id) => {
    const newUsers = savedUsers.___((user) => user.id !== id);

    setSavedUsers(___);
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Users</h1>

      <div className="grid grid-cols-3 gap-4">
        {users.___((user) => {
          const isSaved = savedUsers.some((savedUser) => savedUser.id === user.id);

          return (
            <div key={user.id} className="border p-5 rounded-xl">
              <h2 className="text-xl font-bold">{user.___}</h2>

              <p>{user.email}</p>

              <button onClick={() => handleSave(___)} className="bg-blue-500 text-white px-4 py-2 rounded mt-3">
                {isSaved ? "Saved ✅" : "Save"}
              </button>
            </div>
          );
        })}
      </div>

      <hr className="my-10" />

      <h2 className="text-2xl font-bold mb-4">Saved Users ({savedUsers.___})</h2>

      {savedUsers.map((user) => (
        <div key={user.id} className="flex gap-4 items-center mb-3">
          <p>{user.name}</p>

          <button onClick={() => handleRemove(___)} className="bg-red-500 text-white px-3 py-1 rounded">
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
