import { Router } from 'express';
import {
  handleChat,
  getChats,
  getChatById,
  deleteChat,
} from '../controllers/chatController.js';

const router = Router();

router.use((req, res, next) => {
  const visitorId = req.get('X-Visitor-Id');

  if (!visitorId || visitorId.length > 100) {
    return res.status(400).json({
      error: { message: 'Valid visitor ID required' },
    });
  }

  req.visitorId = visitorId;
  next();
});

router.post('/', handleChat);
router.get('/', getChats);
router.get('/:id', getChatById);
router.delete('/:id', deleteChat);

export default router;
