const { PutCommand } = require("@aws-sdk/lib-dynamodb");
const dynamodb = require("../utils/dynamodb");

const TABLE_NAME = process.env.TABLE_NAME || "Items";

const createItem = async (event) => {
  try {
    const body = JSON.parse(event.body || "{}");

    const { itemId, itemName, category, quantity, price, description } = body;

    if (!itemId || !itemName || !category || quantity == null || price == null) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "Required fields are missing",
        }),
      };
    }

    const now = new Date().toISOString();

    const item = {
      itemId,
      itemName,
      category,
      quantity: Number(quantity),
      price: Number(price),
      description: description || "",
      createdAt: now,
      updatedAt: now,
    };

    await dynamodb.send(
      new PutCommand({
        TableName: TABLE_NAME,
        Item: item,
        ConditionExpression: "attribute_not_exists(itemId)",
      })
    );

    return {
      statusCode: 201,
      body: JSON.stringify({
        message: "Item created successfully",
        data: item,
      }),
    };
  } catch (error) {
    console.error("Create item error:", error);

    return {
      statusCode: error.name === "ConditionalCheckFailedException" ? 409 : 500,
      body: JSON.stringify({
        message:
          error.name === "ConditionalCheckFailedException"
            ? "Item ID already exists"
            : "Internal server error",
      }),
    };
  }
};

module.exports = createItem;