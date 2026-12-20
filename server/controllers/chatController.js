import { getAIResponse } from '../services/aiService.js';
import { pool } from '../services/db.js';
import { v4 as uuid } from 'uuid';

const generateChatName = (text) => {
  const t = text.toLowerCase().trim();

  if (/^(hey|hi|hello|good morning|good evening|howdy|sup|greetings)/.test(t)) return 'Greeting';
  if (/(write|draft|create|compose).*(poem|story|essay|letter|email)/.test(t)) return 'Creative Writing';
  if (/(fix|debug|error|bug|code|function|script)/.test(t)) return 'Coding Help';
  if (/(explain|what is|what are|how does|define)/.test(t)) return 'Explanation';
  if (/(translate|language)/.test(t)) return 'Translation';
  if (/(summarize|summary|tldr)/.test(t)) return 'Summarization';
  if (/(recommend|suggest|best|should i)/.test(t)) return 'Recommendation';
  if (/(plan|schedule|steps to|how to|guide)/.test(t)) return 'Planning';
  if (/(math|calculate|solve|equation)/.test(t)) return 'Math';
  if (/(compare|difference|vs|versus)/.test(t)) return 'Comparison';
  if (/(recipe|cook|food|meal)/.test(t)) return 'Food & Cooking';
  if (/(health|medical|fitness|diet)/.test(t)) return 'Health';
  if (/(travel|trip|country|city)/.test(t)) return 'Travel';
  if (/(money|finance|invest|budget)/.test(t)) return 'Finance';

  return 'New Conversation';
};

export const handleChat = async (req, res, next) => {
  try {
    const { message, chatId } = req.body;
    const visitorId = req.visitorId;

    if (!message?.trim()) {
      return res.status(400).json({
        error: { message: 'Message required' },
      });
    }

    let chat;

    if (chatId) {
      const result = await pool.query(
        'SELECT * FROM chats WHERE id = $1 AND visitor_id = $2',
        [chatId, visitorId]
      );
      chat = result.rows[0];
    }

    if (!chat) {
      chat = {
        id: uuid(),
        visitor_id: visitorId,
        name: generateChatName(message),
        messages: [],
      };
    }

    const history = chat.messages.slice(-20).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    const reply = await getAIResponse(message, history);

    const now = new Date().toISOString();

    chat.messages.push({
      _id: uuid(),
      role: 'user',
      content: message,
      timestamp: now,
    });

    chat.messages.push({
      _id: uuid(),
      role: 'assistant',
      content: reply,
      timestamp: new Date().toISOString(),
    });

    const result = await pool.query(
      `INSERT INTO chats (id, visitor_id, name, messages, created_at, updated_at)
       VALUES ($1, $2, $3, $4::jsonb, NOW(), NOW())
       ON CONFLICT (id)
       DO UPDATE SET messages = EXCLUDED.messages, updated_at = NOW()
       WHERE chats.visitor_id = EXCLUDED.visitor_id
       RETURNING id, name, updated_at`,
      [chat.id, visitorId, chat.name, JSON.stringify(chat.messages)]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        error: { message: 'Chat not found' },
      });
    }

    res.status(200).json({
      reply,
      chatId: result.rows[0].id,
      chatName: result.rows[0].name,
      timestamp: now,
    });
  } catch (err) {
    next(err);
  }
};

export const getChats = async (req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT id AS "_id", name, created_at AS "createdAt",
              updated_at AS "updatedAt"
       FROM chats
       WHERE visitor_id = $1
       ORDER BY updated_at DESC`,
      [req.visitorId]
    );

    res.json(result.rows);
  } catch (err) {
    next(err);
  }
};

export const getChatById = async (req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT id AS "_id", visitor_id AS "visitorId", name, messages,
              created_at AS "createdAt", updated_at AS "updatedAt"
       FROM chats
       WHERE id = $1 AND visitor_id = $2`,
      [req.params.id, req.visitorId]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        error: { message: 'Chat not found' },
      });
    }

    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

export const deleteChat = async (req, res, next) => {
  try {
    await pool.query(
      'DELETE FROM chats WHERE id = $1 AND visitor_id = $2',
      [req.params.id, req.visitorId]
    );

    res.json({ message: 'Deleted' });
  } catch (err) {
    next(err);
  }
};
