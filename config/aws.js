const AWS = require("aws-sdk");

AWS.config.update({
  region: "us-east-1",
});

const s3 = new AWS.S3();
const dynamo = new AWS.DynamoDB.DocumentClient();

module.exports = { s3, dynamo };
