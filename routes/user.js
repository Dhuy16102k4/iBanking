
const express = require('express')
const router = express.Router()
const userController = require('@controllers/userController')
const { authenticateToken } = require('../middleware/authenticateToken')


router.post('/register', userController.register)
router.post('/login', userController.login)

router.post('/refresh', userController.refreshToken)

router.post('/logout', userController.logout)
//router.get('/balance', authenticateToken, userController.getBalance)

router.get('/profile', authenticateToken, userController.getProfile)

module.exports = router;