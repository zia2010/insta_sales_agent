/**
 * Validates and sanitizes the incoming webhook payload.
 * ManyChat sends: { message, userId, clientId (optional) }
 */
export const validateWebhookPayload = (body) => {
  const errors = [];

  if (!body || typeof body !== "object") {
    return { valid: false, errors: ["Request body must be a JSON object"] };
  }

  const { message, userId } = body;

  if (!message || typeof message !== "string") {
    errors.push("'message' is required and must be a string");
  } else if (message.trim().length === 0) {
    errors.push("'message' cannot be empty");
  } else if (message.length > 2000) {
    errors.push("'message' exceeds maximum length of 2000 characters");
  }

  if (!userId || typeof userId !== "string") {
    errors.push("'userId' is required and must be a string");
  } else if (userId.trim().length === 0) {
    errors.push("'userId' cannot be empty");
  }

  if (body.clientId !== undefined && typeof body.clientId !== "string") {
    errors.push("'clientId' must be a string if provided");
  }

  return {
    valid: errors.length === 0,
    errors,
    data: errors.length === 0
      ? {
          message: message.trim(),
          userId: userId.trim(),
          clientId: body.clientId?.trim() || "default",
        }
      : null,
  };
};
