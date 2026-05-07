const users = [
    {name:"Алексей", age:"32", money:1250, img:""},
    {name:"Мария", age:"24", money:890, img:""},
    {name:"Дмитрий", age:"41", money:3400, img:""},
    {name:"Елена", age:"28", money:560, img:""},
    {name:"Сергей", age:"35", money:2100, img:""},
    {name:"Анна", age:"19", money:430, img:""},
];

const usersDiv = document.getElementById('list');
if (usersDiv) {
    usersDiv.innerHTML = users.map(
        item => `<div class="user-card">
            <p>${item.name}</p>
            <p>${item.age}</p>
            <p>${item.money}</p>
        </div>`,
    ).join('');
}