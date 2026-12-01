import express from 'express'

const router = express.Router();

let names = [
    {id: 1, name: "Michelle"},
    {id: 2, name: "Jelyn"},
    {id: 3, name: "Jemershon"},
    {id: 4, name: "Jadyn"},
]

router.get('/', (req, res) => {
    res.json(names)
})

router.get('/:id', (req, res, next) => {
    const id = parseInt(req.params.id)
    const name = names.find((name) => name.id === id)

    if(!name) {
        const error = new Error(`A name with the id of ${id} was NOT found`)
        error.status = 404;
        return next(error)
    }

    res.json(name)
})

router.post('/', (req, res, next) => {
    const {id, name} = req.body;

    if(!id || !name){
        const error = new Error(`Must have a name and id`)
        error.status = 404;
        return next(error)
    }
    
    const newUser = {
        id: names.length + 1,
        name: name
    }

    names.push(newUser)

    res.status(201).json({message: `New user created successfuly`, data: newUser})

})

router.put('/:id', (req, res, next) => {
    const id = parseInt(req.params.id)
    const name = names.find((name) => name.id === id)

    if(!name) {
        const error = new Error(`Please enter existing /:id`)
        error.status = 404;
        return next(error)
    }
    
    name.name = req.body.name;
    res.status(200).json(name)
    
})

router.delete('/:id', (req, res, next) => {
    const id = parseInt(req.params.id)
    const name = names.find((name) => name.id === id)

    if(!name) {
        const error = new Error(`This user is not existing`)
        error.status = 404;
        return next(error)
    }
    
    names = names.filter((name) => name.id !== id);
    res.status(200).json(names)
})

export default router