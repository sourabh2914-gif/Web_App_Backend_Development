import express from 'express'
import auth from '../middleware/auth.js'
import { getItems, createItem, updateItem, deleteItem } from '../controllers/itemsController.js'

const router = express.Router()

router.use(auth)

router.get('/', getItems)
router.post('/', createItem)
router.put('/:id', updateItem)
router.delete('/:id', deleteItem)

export default router
