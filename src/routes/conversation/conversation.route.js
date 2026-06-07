const router = require('express').Router()
const conversationController = require('../../controllers/conversation/conversation.controllers')
router.get(
  '/queryConversationList',
  conversationController.queryConversationListController
)

module.exports = router
