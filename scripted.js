// ==========================
// DOM Elements
// ==========================

const usersContainer = document.getElementById("users");
const loading = document.getElementById("loading");
const searchInput = document.getElementById("search");

let allUsers = [];

// ==========================
// Fetch Users
// ==========================

fetch("https://jsonplaceholder.typicode.com/users")

.then(response => {

    if (!response.ok) {
        throw new Error("Unable to Fetch Data");
    }

    return response.json();

})

.then(users => {

    // Pakistani User Data

    const pakistaniUsers = [

        {
            ...users[0],
            name: "Saman Sajjad",
            username: "saman_sj",
            email: "saman.sajjad@gmail.com",
            phone: "+92 300 1234567",
            website: "samansajjad.dev",
            company: { name: "TechVision Pakistan" },
            address: { city: "Lahore" }
        },

        {
            ...users[1],
            name: "Muneeb Ahmed",
            username: "muneeb_dev",
            email: "muneeb@gmail.com",
            phone: "+92 301 4567890",
            website: "muneeb.dev",
            company: { name: "SoftTech Solutions" },
            address: { city: "Karachi" }
        },

        {
            ...users[2],
            name: "Mariyam Fatima",
            username: "mariyam",
            email: "mariyam@gmail.com",
            phone: "+92 302 4561237",
            website: "mariyam.pk",
            company: { name: "CodeCraft" },
            address: { city: "Islamabad" }
        },

        {
            ...users[3],
            name: "Ali Hassan",
            username: "alihassan",
            email: "ali@gmail.com",
            phone: "+92 303 8881122",
            website: "alihassan.dev",
            company: { name: "NextGen IT" },
            address: { city: "Faisalabad" }
        },

        {
            ...users[4],
            name: "Ayesha Khan",
            username: "ayesha",
            email: "ayesha@gmail.com",
            phone: "+92 304 9876543",
            website: "ayesha.dev",
            company: { name: "Digital Hub" },
            address: { city: "Rawalpindi" }
        },

        {
            ...users[5],
            name: "Hamza Malik",
            username: "hamza",
            email: "hamza@gmail.com",
            phone: "+92 305 1239876",
            website: "hamza.dev",
            company: { name: "Future Tech" },
            address: { city: "Multan" }
        },

        {
            ...users[6],
            name: "Hira Noor",
            username: "hiranoor",
            email: "hira@gmail.com",
            phone: "+92 306 4564567",
            website: "hiranoor.pk",
            company: { name: "Smart Solutions" },
            address: { city: "Peshawar" }
        },

        {
            ...users[7],
            name: "Usman Ali",
            username: "usman",
            email: "usman@gmail.com",
            phone: "+92 307 9873210",
            website: "usman.dev",
            company: { name: "Pak Developers" },
            address: { city: "Sialkot" }
        },

        {
            ...users[8],
            name: "Iqra Shah",
            username: "iqra",
            email: "iqra@gmail.com",
            phone: "+92 308 6547891",
            website: "iqra.dev",
            company: { name: "Creative Coders" },
            address: { city: "Hyderabad" }
        },

        {
            ...users[9],
            name: "Zain Abbas",
            username: "zain",
            email: "zain@gmail.com",
            phone: "+92 309 7412589",
            website: "zain.dev",
            company: { name: "Innovative Systems" },
            address: { city: "Gujranwala" }
        }

    ];

    allUsers = pakistaniUsers;

    loading.style.display = "none";

    displayUsers(allUsers);

})

.catch(error => {

    loading.innerHTML = "<h2 style='color:white;'>❌ Failed to Load Users</h2>";

    console.log(error);

});

// ==========================
// Display Users
// ==========================

function displayUsers(users){

    usersContainer.innerHTML = "";

    users.forEach(user => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `

        <img class="avatar"
        src="https://ui-avatars.com/api/?name=${user.name}&background=2563EB&color=fff&size=128">

        <h2>${user.name}</h2>

        <p><strong>👤 Username:</strong> ${user.username}</p>

        <p><strong>📧 Email:</strong> ${user.email}</p>

        <p><strong>📞 Phone:</strong> ${user.phone}</p>

        <p><strong>🌐 Website:</strong> ${user.website}</p>

        <p><strong>🏢 Company:</strong> ${user.company.name}</p>

        <p><strong>📍 City:</strong> ${user.address.city}</p>

        `;

        usersContainer.appendChild(card);

    });

}

// ==========================
// Search
// ==========================

searchInput.addEventListener("keyup", () => {

    const searchValue = searchInput.value.toLowerCase();

    const filteredUsers = allUsers.filter(user =>

        user.name.toLowerCase().includes(searchValue)

    );

    displayUsers(filteredUsers);

});