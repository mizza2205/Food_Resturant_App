const express = require('express')
const { testUserController } = require('../controllers/testControllers')

//router object
const router = express.Router()

//router GET|POST | DELETE |PUT
router.get('/test-user',testUserController)

//export
module.exports = router