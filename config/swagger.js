import swaggerJSDoc from "swagger-jsdoc";

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Product Inventory API",
      version: "1.0.0",
      description: "API documentation for Product Inventory System"
    },
    servers: [
      {
        url: "http://localhost:9000",
        description: "Local server"
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: ["./router/*.js"] // Swagger reads comments from routes
};

const swaggerSpec = swaggerJSDoc(swaggerOptions);

export default swaggerSpec;
