const input = document.getElementById("notesText");
const saveBtn = document.getElementById("saveBtn");
const  savedNotes = document.getElementById("notesContainer")
let notes = JSON.parse(localStorage.getItem("notes")) || [];



function updateDisplay() {
        savedNotes.innerHTML = "";
    
        notes.forEach((item, index) => {
            const p = document.createElement("p");
            p.textContent = item;
    
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
    
        deleteBtn.addEventListener("click", () => {
            notes.splice(index, 1);
            localStorage.setItem("notes", JSON.stringify(notes));
            updateDisplay();
        });
    
        p.appendChild(deleteBtn);
        savedNotes.appendChild(p);
        });
    }



saveBtn.addEventListener("click",()=>{
    const value = input.value.trim();

    if (value !==""){
        notes.push(value)
        localStorage.setItem("notes",JSON.stringify(notes));
        updateDisplay();
        input.value = "";
    }

})

updateDisplay();


