import React from "react";

const UserDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return <h1>User number {id}</h1>;
};

export default UserDetails;
