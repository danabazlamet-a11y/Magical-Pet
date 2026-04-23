const API_URL = "https://69c26de07518bf8facbe52c4.mockapi.io/api/v1/magicalpet";

const petContainer = document.getElementById("petContainer");
const form = document.getElementById("petForm");

let currentEditId = null;


async function fetchpets() {
  try {
    const response = await fetch(API_URL);
    const pets = await response.json();

    petContainer.innerHTML = "";
    pets.forEach(renderPet);

  } catch (error) {
    console.error("Error fetching pets:", error);
  }
}

fetchpets();


function renderPet(pet) {
  const div = document.createElement("div");
  div.className = "pet-card";

  div.innerHTML = `
    <h2>${pet.name}</h2>
    <p>Type: ${pet.type}</p>
    <p>Color: ${pet.color}</p>
    <p>Description: ${pet.description}</p>
    <button class="edit-btn">Edit</button>
    <button class="delete-btn">Delete</button>
  `;

  petContainer.appendChild(div);

 
  const deleteBtn = div.querySelector(".delete-btn");
  deleteBtn.addEventListener("click", async () => {
    const confirmDelete = confirm("Are you sure you want to delete this pet?");
    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${pet.id}`, {
        method: "DELETE"
      });

      if (response.ok) {
        fetchpets();
      }

    } catch (error) {
      console.error("Error deleting pet:", error);
    }
  });

  
  const editBtn = div.querySelector(".edit-btn");
  editBtn.addEventListener("click", () => {
    document.getElementById("petName").value = pet.name;
    document.getElementById("type").value = pet.type;
    document.getElementById("color").value = pet.color;
    document.getElementById("description").value = pet.description;

    currentEditId = pet.id;
  });
}


form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("petName").value;
  const type = document.getElementById("type").value;
  const color = document.getElementById("color").value;
  const description = document.getElementById("description").value;

  const petData = { name, type, color, description };

  try {
    if (currentEditId) {
   
      const response = await fetch(`${API_URL}/${currentEditId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(petData)
      });

      if (response.ok) {
        currentEditId = null;
        form.reset();
        fetchpets();
      }

    } else {
   
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(petData)
      });

      if (response.ok) {
        form.reset();
        fetchpets();
      }
    }

  } catch (error) {
    console.error("Error saving pet:", error);
  }
});