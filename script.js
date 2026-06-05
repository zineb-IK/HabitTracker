let selectedDate = new Date();

let habits = JSON.parse(localStorage.getItem("habits")) || [
    { name: "Revision", type: "count", count: 0, goal: 2, unit: "module", done: false },
    { name: "play instrument", type: "count", count: 0, goal: 30, unit: "min", done: false },
    { name: "Sport", type: "check", count: 0, goal: 1, unit: "", done: false }
];

const daysName = ["DIM", "LUN", "MAR", "MER", "JEU", "VEN", "SAM"];
const months = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
];

function saveHabits() {
    localStorage.setItem("habits", JSON.stringify(habits));
}

function displayWeek() {
    const week = document.getElementById("week");
    week.innerHTML = "";

    let monday = new Date(selectedDate);
    let day = monday.getDay();
    let diff = day === 0 ? -6 : 1 - day;
    monday.setDate(monday.getDate() + diff);

    for (let i = 0; i < 7; i++) {
        let d = new Date(monday);
        d.setDate(monday.getDate() + i);

        let div = document.createElement("div");
        div.className = "day";

        if (sameDate(d, selectedDate)) {
            div.classList.add("active");
        }

        div.innerHTML = `
            <small>${daysName[d.getDay()]}</small>
            <strong>${d.getDate()}</strong>
        `;

        div.onclick = function () {
            selectedDate = d;
            updateAll();
        };

        week.appendChild(div);
    }
}

function displayDate() {
    document.getElementById("selectedDate").textContent =
        daysName[selectedDate.getDay()] + " " +
        selectedDate.getDate() + " " +
        months[selectedDate.getMonth()] + " " +
        selectedDate.getFullYear();

    document.getElementById("dateInput").value = selectedDate.toISOString().split("T")[0];
}

function addHabit() {
    const name = document.getElementById("habitName").value.trim();
    const type = document.getElementById("habitType").value;
    const goal = Number(document.getElementById("habitGoal").value);
    const unit = document.getElementById("habitUnit").value.trim();

    if (name === "") {
        alert("Écris le nom de l'habitude");
        return;
    }

    habits.push({
        name: name,
        type: type,
        count: 0,
        goal: type === "count" && goal > 0 ? goal : 1,
        unit: type === "count" ? unit : "",
        done: false
    });

    document.getElementById("habitName").value = "";
    document.getElementById("habitGoal").value = "";
    document.getElementById("habitUnit").value = "";

    saveHabits();
    displayHabits();
}

function displayHabits() {
    const list = document.getElementById("habitList");
    list.innerHTML = "";

    let completed = 0;

    habits.forEach((habit, index) => {
        if (habit.done) completed++;

        let div = document.createElement("div");
        div.className = habit.done ? "habit completed" : "habit";

        div.innerHTML = `
            <div class="left">
                <input type="checkbox" ${habit.done ? "checked" : ""} onchange="toggleDone(${index})">

                <div>
                    <div class="habit-name">${habit.name}</div>
                    <div class="habit-info">
                        ${habit.type === "count" ? habit.count + " / " + habit.goal + " " + habit.unit : "À cocher"}
                    </div>
                </div>
            </div>

            <div class="actions">
                ${habit.type === "count" ? `
                    <button class="circle" onclick="decrease(${index})">-</button>
                    <strong>${habit.count}</strong>
                    <button class="circle" onclick="increase(${index})">+</button>
                ` : ""}

                <button class="delete" onclick="deleteHabit(${index})">×</button>
            </div>
        `;

        list.appendChild(div);
    });

    let percent = habits.length === 0 ? 0 : Math.round((completed / habits.length) * 100);

    document.getElementById("progress").textContent = percent + "%";
    document.getElementById("progressFill").style.width = percent + "%";
}

function toggleDone(index) {
    habits[index].done = !habits[index].done;
    saveHabits();
    displayHabits();
}

function increase(index) {
    habits[index].count++;

    if (habits[index].count >= habits[index].goal) {
        habits[index].done = true;
    }

    saveHabits();
    displayHabits();
}

function decrease(index) {
    if (habits[index].count > 0) {
        habits[index].count--;
    }

    if (habits[index].count < habits[index].goal) {
        habits[index].done = false;
    }

    saveHabits();
    displayHabits();
}

function deleteHabit(index) {
    habits.splice(index, 1);
    saveHabits();
    displayHabits();
}

function resetDay() {
    habits.forEach(habit => {
        habit.count = 0;
        habit.done = false;
    });

    saveHabits();
    displayHabits();
}

function goToday() {
    selectedDate = new Date();
    updateAll();
}

document.getElementById("dateInput").addEventListener("change", function () {
    selectedDate = new Date(this.value);
    updateAll();
});

function sameDate(a, b) {
    return a.getDate() === b.getDate() &&
           a.getMonth() === b.getMonth() &&
           a.getFullYear() === b.getFullYear();
}

function updateAll() {
    displayWeek();
    displayDate();
    displayHabits();
}

updateAll();