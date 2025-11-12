import React, { useEffect, useState } from "react";

function UserCard() {
  const [data, setData] = useState([]);


  async function FetchData() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const jsonData = await response.json();
    console.log(jsonData);
    setData(jsonData);
  }

  useEffect(() => {
    FetchData();
  }, []);

  return (
    <>
      <div className="min-h-screen bg-gray-100 flex flex-col items-center py-8">
        <h2 className="text-3xl font-bold text-blue-600 mb-6">All Users Profile Cards </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {data.map((user) => (
            <div
              key={user.id}
              className="bg-white shadow-lg rounded-2xl p-5 w-[300px] border border-gray-200 hover:scale-105 transition-transform duration-300"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{user.name}</h3>
              <p className="text-gray-600 text-sm mb-1">
                <span className="font-medium text-gray-700">Email:</span> {user.email}
              </p>
              <p className="text-gray-600 text-sm mb-1">
                <span className="font-medium text-gray-700">Phone:</span> {user.phone}
              </p>
              <p className="text-gray-600 text-sm mb-1">
                <span className="font-medium text-gray-700">Address:</span>{" "}
                {user.address.suite}, {user.address.street}, {user.address.city},{" "}
                {user.address.zipcode}
              </p>
              <p className="text-gray-600 text-sm">
                <span className="font-medium text-gray-700">Website:</span> {user.website}
              </p>
            </div>
          ))}
        </div>
        {/* <button className="bg-blue-400 px-8 py-2 rounded-2xl text-white font-bold hover:bg-blue-600 cursor-pointer duration-600 ease-in-out" onClick={FetchData}>{data ? "users" : "Data"}</button> */}
      </div>
    </>
  );
}

export default UserCard;
