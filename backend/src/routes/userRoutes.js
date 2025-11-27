const express = require('express');
const userController = require('../controllers/userController');

const router = express.Router();

// POST /api/users/createUser
router.post('/createUser', userController.createUser);

// POST /api/users/updateUser
router.post('/updateUser', userController.updateUser);

// GET /api/users/getUserById?id=<id>
router.get('/getUserById', userController.getUserById);

// POST /api/users/validateCredentials
router.post('/validateCredentials', userController.validateCredentials);

// GET /api/users/:id
router.get('/:id', userController.getUserById);

// GET /api/users
router.get('/', userController.getAllUsers);

module.exports = router;
