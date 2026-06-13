import Link from "next/link";
import React from "react";

const Users = () => {
  return (
    <div>
      <h1 className="text-xl">Users</h1>
      <ul className="mt-10 flex flex-col gap-2">
        <Link href="/dashboard/users/1">User 1</Link>
        <Link href="/dashboard/users/2">User 2</Link>
        <Link href="/dashboard/users/3">User 3</Link>
      </ul>
    </div>
  );
};

export default Users;
