const express = require('express');
const router = express.Router();
const authService = require('../services/authentication');
const userController = require('../controllers/userController')

router.post('/', userController.createUser);
router.use(authService.authenticateJWT);
// add admin function
router.get('/', userController.getUsers);
router.get('/:id', userController.getUser);
router.patch('/:id', userController.editUser);
router.delete('/:id', userController.deleteUser);


module.exports = router;