const button = document.querySelector('#get-names')
const display = document.querySelector('#display-names')

async function displayNames() {
    
    try {
        const res = await fetch('http://localhost:5000/api/names')

        if(!res.ok){
            throw new Error(`Failed to fetch names`)
        }

        const data = await res.json();
        display.innerHTML = '';

        data.forEach((name) => {
            const newElement = document.createElement('div');
            newElement.textContent = name.name;
            display.appendChild(newElement);
        });
    } catch (error) {
        console.log(error);
    }

}

button.addEventListener('click', displayNames)