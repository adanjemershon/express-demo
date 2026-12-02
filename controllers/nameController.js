let names = [
    {id: 1, name: "Michelle"},
    {id: 2, name: "Jelyn"},
    {id: 3, name: "Jemershon"},
    {id: 4, name: "Jadyn"},
]

//Read All Names
export const getAllNames = (req, res) => {
    res.json(names)
}

// Read Name
export const getName = (req, res, next) => {
    const id = parseInt(req.params.id)
    const name = names.find((name) => name.id === id)

    if(!name) {
        const error = new Error(`A name with the id of ${id} was NOT found`)
        error.status = 404;
        return next(error)
    }

    res.json(name)
}

// Create Name
export const createName = (req, res, next) => {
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

}

// Update Name
export const putName = (req, res, next) => {
    const id = parseInt(req.params.id)
    const name = names.find((name) => name.id === id)

    if(!name) {
        const error = new Error(`Please enter existing /:id`)
        error.status = 404;
        return next(error)
    }
    
    name.name = req.body.name;
    res.status(200).json(name)
    
}

// Delete Name
export const deleteName = (req, res, next) => {
    const id = parseInt(req.params.id)
    const name = names.find((name) => name.id === id)

    if(!name) {
        const error = new Error(`This user is not existing`)
        error.status = 404;
        return next(error)
    }

    names = names.filter((name) => name.id !== id);
    res.status(200).json(names)
}