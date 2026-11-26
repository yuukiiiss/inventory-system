# Inventory System

A serverless inventory management system built using AWS Lambda and Amazon DynamoDB.

## Project Overview

Inventory System is a cloud-based application designed to manage inventory data through serverless computing. The application provides basic CRUD (Create, Read, Update, Delete) operations for inventory items.

## Technologies Used

- **AWS Lambda** – Executes backend application logic.
- **Amazon DynamoDB** – Stores inventory data.
- **AWS Lambda Function URL** – Provides an HTTP endpoint for API access.
- **Node.js** – Backend runtime.
- **AWS SDK for JavaScript** – Communicates with AWS services.

## Architecture

The application uses a serverless architecture:

1. HTTP requests are received through AWS Lambda Function URL.
2. AWS Lambda processes requests using Node.js.
3. Lambda communicates with Amazon DynamoDB.
4. DynamoDB stores and retrieves inventory records.

## Features

- Create inventory items.
- Retrieve all inventory items.
- Update existing inventory items.
- Delete inventory items.

## Database Structure

**Table Name:** `Items`

| Attribute | Data Type | Description |
|---|---|---|
| itemId | String | Primary key |
| itemName | String | Inventory item name |
| category | String | Item category |
| quantity | Number | Available stock |
| price | Number | Item price |
| description | String | Item description |
| createdAt | String | Creation timestamp |
| updatedAt | String | Last update timestamp |

## Project Structure

```text
inventory-system/
├── src/
│   ├── handlers/
│   │   ├── createItem.js
│   │   ├── deleteItem.js
│   │   ├── getItems.js
│   │   ├── setupDatabase.js
│   │   └── updateItem.js
│   └── utils/
│       └── dynamodb.js
├── index.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## AWS Configuration

| Component | Configuration |
|---|---|
| AWS Region | us-east-1 |
| Lambda Function | inventory-system-api |
| Runtime | Node.js 22.x |
| Database | Amazon DynamoDB |
| Table Name | Items |
| Authentication | AWS IAM |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/items` | Create an item |
| GET | `/items` | Retrieve all items |
| PUT | `/items/{id}` | Update an item |
| DELETE | `/items/{id}` | Delete an item |

## Testing

The backend CRUD operations have been tested successfully using AWS Lambda invocation.

All four operations returned the expected responses.