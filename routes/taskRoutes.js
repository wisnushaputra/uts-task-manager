const express = require('express');
const router = express.Router();
const multer = require('multer');


const upload = multer();

const taskController = require('../controllers/taskController');


router.get('/', taskController.getAllTasks);            
router.get('/:id', taskController.getTaskById);         
router.post('/', upload.none(), taskController.createTask);            
router.put('/:id', upload.none(), taskController.updateTask);         
router.delete('/:id', taskController.deleteTask);       

module.exports = router;