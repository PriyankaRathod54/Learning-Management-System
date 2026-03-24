import asyncHandler from 'express-async-handler';

// @desc    Process chatbot message
// @route   POST /api/chat
// @access  Public
const processChat = asyncHandler(async (req, res) => {
  const { message } = req.body;
  
  if (!message) {
      res.status(400);
      throw new Error('Message is required');
  }
  
  const lowerMsg = message.toLowerCase();
  
  let responseText = "I'm a simple AI assistant. How can I help you today? You can ask me about courses, programming doubts, or platform navigation.";
  
  if (lowerMsg.includes('course') || lowerMsg.includes('learn')) {
      responseText = "We offer a variety of Computer Science courses including Python, Data Structures, Web Development, and Machine Learning. You can browse them on our Catalog page.";
  } else if (lowerMsg.includes('python')) {
      responseText = "Python is a great choice! We have a complete 'Python Programming' course that takes you from basics to advanced concepts. It's free!";
  } else if (lowerMsg.includes('payment') || lowerMsg.includes('pay') || lowerMsg.includes('price')) {
      responseText = "We have both free and paid courses. Paid courses can be securely purchased using our Stripe-integrated payment system. Once paid, courses appear in your dashboard instantly.";
  } else if (lowerMsg.includes('help') || lowerMsg.includes('navigate')) {
      responseText = "Use the top navigation bar to access the Home, Courses, or your Login area. Once logged in, you'll have access to your personalized Dashboard.";
  } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
      responseText = "Hello! Welcome to CodeLearn Hub. I'm your AI study assistant. Do you need a course recommendation?";
  } else if (lowerMsg.includes('error') || lowerMsg.includes('bug') || lowerMsg.includes('code')) {
      responseText = "If you're stuck on a coding bug, try to isolate the exact line causing the issue using print statements or a debugger. Also reading the exact error message usually points to the problem.";
  }
  
  // Simulate slight API delay
  setTimeout(() => {
    res.json({ response: responseText });
  }, 1000);
});

export { processChat };
