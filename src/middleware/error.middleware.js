export const errorHandler = (err, req, res, _next) => {
  console.error("[Error]", err.message);

  res.status(500).json({
    version: "v1",
    content: {
      messages: [
        {
          type: "text",
          text: "Something went wrong. We'll get back to you shortly.",
        },
      ],
    },
  });
};
