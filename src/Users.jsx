import React, { useEffect, useState } from "react";
import User from "./User";

const Users = () => {
  const [user, setUser] = useState([]);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, []);
  return (
    <div>
      {user.map((u) => (
        <User key={u.id} user={u} />
      ))}
    </div>
  );
};

export default Users;
