const Home = async () => {
  'use cache'
  const res = await fetch("http://localhost:3000/api/books");
  if (!res.ok) throw new Error("Failed to fetch");
  const books = await res.json();

  return (
    <div>
      <h1 className="text-2xl">Welcome to next.js</h1>
      <div className="mt-4">
        {books.map((book, i) => {
          return <p key={i}>{book.name}</p>;
        })}
      </div>
    </div>
  );
};

export default Home;
