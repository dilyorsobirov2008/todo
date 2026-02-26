const qiymat = document.querySelector(".inpQiymat");
const tugma = document.querySelector(".sendBtn");
const list = document.querySelector(".list");
const modal = document.querySelector(".openmodal");
let newTodo = [];

tugma.addEventListener("click", (e) => {
    e.preventDefault();

    if (qiymat.value.trim() === "") return;

    const todo = {
        id: Date.now(),
        text: qiymat.value
    };

    newTodo.push(todo);
    renderData(newTodo);
    qiymat.value = "";
});

function renderData(items) {
    list.innerHTML = "";

    items.forEach(i => {
        const newLi = document.createElement("li");
        // Tailwind bilan chiroyli dizayn beramiz
        newLi.className = "bg-white p-4 rounded-lg shadow-sm flex justify-between items-center border-l-4 border-blue-500 mb-2 animate-in fade-in slide-in-from-left-5";
        
        newLi.innerHTML = `
            <p class="text-gray-800 font-medium">${i.text}</p>
            <button onclick="ochirish(${i.id})" class="bg-red-100 text-red-600 px-3 py-1 rounded-md hover:bg-red-200 transition-colors cursor-pointer text-sm">
                O'chirish
            </button>
        `;
        list.appendChild(newLi);
    });
}

function ochirish(id) {
    // Modalda xabar ko'rsatish
    modal.innerHTML = "<h1 class='text-red-500 font-bold'>Ma'lumot o'chirildi!</h1>";
    modal.classList.add("ring-2", "ring-red-400"); 

    setTimeout(() => {
        newTodo = newTodo.filter(i => i.id !== id);
        renderData(newTodo);
        
        // Modalni asl holiga qaytarish (ixtiyoriy)
        modal.innerHTML = "<h1 class='text-xl font-semibold text-gray-700'>Dilyor</h1>";
        modal.classList.remove("ring-2", "ring-red-400");
    }, 800); 
}