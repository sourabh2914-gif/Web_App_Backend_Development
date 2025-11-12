import Item from '../models/Item.js'

export async function getItems(req, res, next) {
  try {
    const items = await Item.find({ user: req.user.id }).sort({ createdAt: -1 })
    res.json(items)
  } catch (err) {
    next(err)
  }
}

export async function createItem(req, res, next) {
  try {
    const { title, description } = req.body
    if (!title) return res.status(400).json({ message: 'Title is required' })
    const item = await Item.create({ user: req.user.id, title, description })
    res.status(201).json(item)
  } catch (err) {
    next(err)
  }
}

export async function updateItem(req, res, next) {
  try {
    const { id } = req.params
    const item = await Item.findById(id)
    if (!item) return res.status(404).json({ message: 'Item not found' })
    if (item.user.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' })

    const { title, description, completed } = req.body
    if (typeof title !== 'undefined') item.title = title
    if (typeof description !== 'undefined') item.description = description
    if (typeof completed !== 'undefined') item.completed = completed
    await item.save()
    res.json(item)
  } catch (err) {
    next(err)
  }
}

export async function deleteItem(req, res, next) {
  try {
    const { id } = req.params
    const item = await Item.findById(id)
    if (!item) return res.status(404).json({ message: 'Item not found' })
    if (item.user.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' })
    await item.remove()
    res.json({ message: 'Deleted' })
  } catch (err) {
    next(err)
  }
}
