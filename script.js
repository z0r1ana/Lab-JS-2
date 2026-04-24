// Завдання 2
let name = "Василь";
let admin = name;
console.log(admin);


// Завдання 3 (API)
async function fetchCounties() {
    const response = await fetch("https://api.census.gov/data/2020/acs/acs5/profile?get=NAME&for=county:*");
    const data = await response.json();

    return data.slice(1).map(item => ({
        name: item[0],
        state: item[1],
        county: item[2]
    }));
}

async function findCountyCode(countyName) {
    const counties = await fetchCounties();
    const found = counties.find(c => c.name === countyName);

    return found ? found.state + found.county : "Не знайдено";
}

document.getElementById("btn").addEventListener("click", async () => {
    const input = document.getElementById("countyInput").value;
    const code = await findCountyCode(input);
    document.getElementById("result").innerText = code;
});


// Завдання 4 (форма)
document.getElementById("myForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const first = document.getElementById("first_name").value;
    const last = document.getElementById("last_name").value;
    const email = document.getElementById("email").value;

    if (!first || !last || !email) {
        alert("Заповніть всі поля!");
        return;
    }

    alert(`Ім'я: ${first} ${last}, Email: ${email}`);
});


// Завдання 5 (анімація)
let position = 0;

document.getElementById("left").addEventListener("click", () => {
    position -= 100;
    document.getElementById("elid").style.transform = `translateX(${position}px)`;
});

document.getElementById("right").addEventListener("click", () => {
    position += 100;
    document.getElementById("elid").style.transform = `translateX(${position}px)`;
});