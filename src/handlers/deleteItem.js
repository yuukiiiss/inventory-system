const { DeleteCommand } = require("@aws-sdk/lib-dynamodb");
const dynamodb = require("../utils/dynamodb");

const TABLE_NAME = process.env.TABLE_NAME || "Items";

const deleteItem = async (event) => {
  try {
    const itemId = event.pathParameters?.id;

    if (!itemId) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Item ID is required" }),
      };
    }

    await dynamodb.send(
      new DeleteCommand({
        TableName: TABLE_NAME,
        Key: { itemId },
        ConditionExpression: "attribute_exists(itemId)",
      })
    );

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Item deleted successfully" }),
    };
  } catch (error) {
    console.error("Delete item error:", error);

    return {
      statusCode:
        error.name === "ConditionalCheckFailedException" ? 404 : 500,
      body: JSON.stringify({
        message:
          error.name === "ConditionalCheckFailedException"
            ? "Item not found"
            : "Internal server error",
      }),
    };
  }
};

module.exports = deleteItem;