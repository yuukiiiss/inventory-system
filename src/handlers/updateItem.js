const { UpdateCommand } = require("@aws-sdk/lib-dynamodb");
const dynamodb = require("../utils/dynamodb");

const TABLE_NAME = process.env.TABLE_NAME || "Items";

const updateItem = async (event) => {
  try {
    const itemId = event.pathParameters?.id;
    const body = JSON.parse(event.body || "{}");

    if (!itemId) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Item ID is required" }),
      };
    }

    const allowedFields = [
      "itemName",
      "category",
      "quantity",
      "price",
      "description",
    ];

    const fields = Object.keys(body).filter((key) =>
      allowedFields.includes(key)
    );

    if (fields.length === 0) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "No valid fields to update" }),
      };
    }

    const updateExpression = fields
      .map((field) => `#${field} = :${field}`)
      .join(", ");

    const expressionAttributeNames = {};
    const expressionAttributeValues = {};

    fields.forEach((field) => {
      expressionAttributeNames[`#${field}`] = field;
      expressionAttributeValues[`:${field}`] =
        ["quantity", "price"].includes(field)
          ? Number(body[field])
          : body[field];
    });

    await dynamodb.send(
      new UpdateCommand({
        TableName: TABLE_NAME,
        Key: { itemId },
        UpdateExpression: `SET ${updateExpression}, updatedAt = :updatedAt`,
        ExpressionAttributeNames: expressionAttributeNames,
        ExpressionAttributeValues: {
          ...expressionAttributeValues,
          ":updatedAt": new Date().toISOString(),
        },
        ConditionExpression: "attribute_exists(itemId)",
      })
    );

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Item updated successfully" }),
    };
  } catch (error) {
    console.error("Update item error:", error);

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

module.exports = updateItem;