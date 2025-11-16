import swaggerJsDoc from 'swagger-jsdoc';
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My Express API (TypeScript)",
      version: "1.0.0",
      description: "API documentation generated using Swagger",
    },
    servers: [
      {
        url: "http://localhost:9000",
      },
    ],
  },
  apis: ["./src/routes/**/*.ts"],
};

const swaggerSpec = swaggerJsDoc(options);
export default swaggerSpec;