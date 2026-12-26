const express = require('express');
const auth = require('../middlewares/authMiddleware');
const { createTodo, getTodos, toggleTodo, deleteTodo } = require('../controllers/todoControllers');

const router = express.Router();
router.use(auth);

router.post('/createtodo', createTodo);
router.get('/getalltodo', getTodos);
router.patch('/completetodo/:id', toggleTodo);
router.delete('/removetodo/:id', deleteTodo);

module.exports = router;