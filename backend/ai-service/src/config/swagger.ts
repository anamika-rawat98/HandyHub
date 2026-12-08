import swaggerAutogen from "swagger-autogen";

const doc = {
  info: {
    title: "HandyHub AI Search",
    description: "Rest APIs for AI communication",
    version: "1.0.0",
  },
  servers: [
    {
      url: "http://localhost:4002",
    },
  ],
};

const outputFile = "./swagger-output.json";
const endpointsFiles = ["./src/index.ts"];

await swaggerAutogen({ openapi: "3.0.0" })(outputFile, endpointsFiles, doc);
