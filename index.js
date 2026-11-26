const createItem = require("./src/handlers/createItem");
const getItems = require("./src/handlers/getItems");
const updateItem = require("./src/handlers/updateItem");
const deleteItem = require("./src/handlers/deleteItem");

exports.handler = async (event) => {
  const method = event.requestContext.http.method;
  const path = event.rawPath;

  if (method === "POST" && path === "/items") {
    return await createItem(event);
  }

  if (method === "GET" && path === "/items") {
    return await getItems(event);
  }

  const itemPath = path.match(/^\/items\/([^/]+)$/);

  if (itemPath) {
    event.pathParameters = {
      id: decodeURIComponent(itemPath[1]),
    };

    if (method === "PUT") {
      return await updateItem(event);
    }

    if (method === "DELETE") {
      return await deleteItem(event);
    }
  }

  return {
    statusCode: 404,
    body: JSON.stringify({
      message: "Route not found",
    }),
  };
};