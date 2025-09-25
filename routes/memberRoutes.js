import express from 'express';
import { getMembers, createMember, updateMember, deleteMember } from '../controllers/memberController.js';
import { protect } from '../middleware/auth.js';
const router = express.Router();
router.get('/', getMembers);
router.post('/', protect, createMember);
router.put('/:id', protect, updateMember);
router.delete('/:id', protect, deleteMember);
export default router;