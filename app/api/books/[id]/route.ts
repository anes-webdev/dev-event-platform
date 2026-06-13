import books from "../../db";

export const DELETE = async (
  request: Request,
  context: { params: { id: string } },
) => {
  const id = +context.params.id;
  const index = books.findIndex((book) => book.id === id);
  books.splice(index, 1);
  return Response.json(books);
};
