import express from 'express'; 
import { chat, agentChat } from '../controllers/chat.controller.js'; 
import protect from '../middleware/protect.js'; 

const chatRouter = express.Router(); 

chatRouter.post('/chat', protect, chat); 

chatRouter.post('/agent-chat', protect, agentChat); 

export default chatRouter;