const { handler } = require("./index");

const testEvent = {
  version: "2.0",
  routeKey: "$default",
  rawPath: "/items",
  rawQueryString: "",
  headers: {},
  requestContext: {
    http: {
      method: "GET",
      path: "/items",
    },
  },
  isBase64Encoded: false,
};

handler(testEvent).then((response) => {
  console.log("Status Code:", response.statusCode);
  console.log("Response:", response.body);
});