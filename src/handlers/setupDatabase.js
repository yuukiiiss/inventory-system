const {
  DynamoDBClient,
  CreateTableCommand,
} = require("@aws-sdk/client-dynamodb");

const client = new DynamoDBClient({
  region: process.env.AWS_REGION || "us-east-1",
});

exports.handler = async () => {
  const tableName = process.env.TABLE_NAME || "Items";

  try {
    const result = await client.send(
      new CreateTableCommand({
        TableName: tableName,
        AttributeDefinitions: [
          {
            AttributeName: "itemId",
            AttributeType: "S",
          },
        ],
        KeySchema: [
          {
            AttributeName: "itemId",
            KeyType: "HASH",
          },
        ],
        BillingMode: "PAY_PER_REQUEST",
      })
    );

    return {
      statusCode: 200,
      body: JSON.stringify(result.TableDescription),
    };
  } catch (error) {
    console.error(error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: error.message,
      }),
    };
  }
};