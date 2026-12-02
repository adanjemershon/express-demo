import express from 'express'
import {getAllNames, getName, createName, putName, deleteName} from '../controllers/nameController.js'

const router = express.Router();

router.get('/', getAllNames)

router.get('/:id', getName)

router.post('/', createName)

router.put('/:id', putName)

router.delete('/:id', deleteName)

export default router