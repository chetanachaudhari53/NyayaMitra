const express = require('express');
const router = express.Router();
const Connection = require('../models/Connection');
const User = require('../models/User');
const { auth } = require('./users');
let io = null;

router.setIO = (ioInstance) => {
  io = ioInstance;
};

// Request connection to a lawyer
router.post('/request', auth, async (req, res) => {
  try {
    const { lawyerId, message } = req.body;
    const lawyer = await User.findById(lawyerId);
    if (!lawyer || lawyer.role !== 'lawyer') {
      return res.status(400).json({ message: 'Invalid lawyer' });
    }
    if (lawyer.lawyerStatus !== 'approved') {
      return res.status(400).json({ message: 'Lawyer not available' });
    }
    
    const user = await User.findById(req.user.id);
    const connection = new Connection({ user: req.user.id, lawyer: lawyerId, message });
    await connection.save();
    
    // Emit real-time notification to lawyer
    if (io) {
      io.emit('new-connection-request', {
        connectionId: connection._id,
        from: user.name,
        userId: req.user.id,
        lawyerId: lawyerId,
        message: message,
        createdAt: connection.createdAt,
      });
      
      // Also emit to lawyer's specific socket if connected
      io.to(`lawyer-${lawyerId}`).emit('new-request', {
        connectionId: connection._id,
        from: user.name,
        userId: req.user.id,
        message: message,
        createdAt: connection.createdAt,
      });
    }
    
    res.status(201).json({ message: 'Request sent successfully', connection });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Update connection status (lawyer side)
router.patch('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body; // accepted | rejected | closed
    const connection = await Connection.findById(req.params.id).populate('user lawyer', 'name email role');
    if (!connection) return res.status(404).json({ message: 'Not found' });
    
    // Only the involved lawyer can change status
    if (String(connection.lawyer._id) !== String(req.user.id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const Chat = require('../models/Chat');
    
    // If accepted, ensure a Chat object exists between them
    if (status === 'accepted') {
      const existingChat = await Chat.findOne({ 
        user: connection.user._id, 
        lawyer: connection.lawyer._id 
      });
      
      if (!existingChat) {
        const newChat = new Chat({
          user: connection.user._id,
          lawyer: connection.lawyer._id,
          messages: [{
            sender: 'bot',
            text: `Connection accepted! You can now chat with Lawyer ${connection.lawyer.name}.`,
            language: 'en'
          }]
        });
        await newChat.save();
      }
    }

    connection.status = status;
    await connection.save();
    res.json(connection);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// List my connections (as user or lawyer)
router.get('/', auth, async (req, res) => {
  try {
    const connections = await Connection.find({
      $or: [{ user: req.user.id }, { lawyer: req.user.id }],
    }).populate('user lawyer', 'name email role');
    res.json({ connections });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// List my connections (as user or lawyer) - alias
router.get('/mine', auth, async (req, res) => {
  try {
    const connections = await Connection.find({
      $or: [{ user: req.user.id }, { lawyer: req.user.id }],
    }).populate('user lawyer', 'name email role');
    res.json({ connections });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get connection messages with optional search
router.get('/:id/messages', auth, async (req, res) => {
  try {
    const conn = await Connection.findById(req.params.id);
    if (!conn) return res.status(404).json({ message: 'Connection not found' });
    const isParticipant =
      String(conn.user) === String(req.user.id) || String(conn.lawyer) === String(req.user.id);
    if (!isParticipant) return res.status(403).json({ message: 'Forbidden' });

    let messages = conn.messages || [];
    const q = (req.query.q || '').trim().toLowerCase();
    if (q) {
      messages = messages.filter((m) => (m.text || '').toLowerCase().includes(q));
    }
    res.json({ messages });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
