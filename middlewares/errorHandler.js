const errorHandler = (err, req, res, next) => {
    // Default values
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";
  
    // Log for debugging (remove or replace with logger in prod)
    console.error("ERROR: ", err);
  
    res.status(statusCode).json({
      message: message
    });
  };
  
  export default errorHandler;
  