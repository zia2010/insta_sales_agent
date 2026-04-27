import { validateWebhookPayload } from "../utils/validate.js";
import { logger } from "../core/logger.js";

export const handleWebhook = async (req, res, next) => {
  try {
    const { valid, errors, data } = validateWebhookPayload(req.body);

    if (!valid) {
      return res.status(400).json({ reply: null, errors });
    }

    const { message, userId, clientId } = data;

    logger.info(`[${clientId}] User ${userId}: "${message}"`);

    // Phase 1: Static reply (AI integration comes in Phase 2)
    const reply = `Thanks for reaching out! We got your message. A team member will follow up shortly.`;

    res.json({
      version: "v1",
      content: {
        messages: [
          {
            type: "text",
            text: reply,
          },
        ],
      },
    });
  } catch (err) {
    next(err);
  }
};
