const { ScanCommand } = require("@aws-sdk/lib-dynamodb");
const dynamodb = require("../utils/dynamodb");

const TABLE_NAME = process.env.TABLE_NAME || "Items";

const getItems = async () => {
  try {
    const result = await dynamodb.send(
      new ScanCommand({
        TableName: TABLE_NAME,
      })
    );

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Items retrieved successfully",
        data: result.Items || [],
      }),
    };
  } catch (error) {
    console.error("Get items error:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Internal server error",
      }),
    };
  }
};

module.exports = getItems;