
// Sample travel schedule

let activities = {
    1: [
        {
            time: "09:00",
            name: "Hotel Check-in",
            location: "Agra",
            description: "Arrive at the hotel, complete check-in and relax."
        },
        {
            time: "11:00",
            name: "Visit Taj Mahal",
            location: "Taj Mahal, Agra",
            description: "Explore the beautiful architecture and history of the Taj Mahal."
        },
        {
            time: "16:00",
            name: "Agra Fort Visit",
            location: "Agra Fort, Agra",
            description: "Discover the historical Mughal architecture and monuments."
        }
    ],

    2: [
        {
            time: "09:00",
            name: "Visit Fatehpur Sikri",
            location: "Fatehpur Sikri",
            description: "Explore the historical city and its beautiful monuments."
        },
        {
            time: "13:00",
            name: "Local Food Exploration",
            location: "Agra Market",
            description: "Enjoy local food and discover traditional flavours."
        },
        {
            time: "17:00",
            name: "Shopping",
            location: "Sadar Bazaar, Agra",
            description: "Explore local markets and shop for souvenirs."
        }
    ],

    3: [
        {
            time: "09:00",
            name: "Breakfast",
            location: "Hotel",
            description: "Enjoy breakfast before starting your final day."
        },
        {
            time: "11:00",
            name: "Local Sightseeing",
            location: "Agra",
            description: "Explore nearby attractions and capture memories."
        },
        {
            time: "15:00",
            name: "Hotel Check-out",
            location: "Agra",
            description: "Complete check-out and prepare for your return journey."
        }
    ]
};

let currentDay = 1;

// Display activities

function displayActivities(day) {

    const activityList = document.getElementById("activityList");

    const dayTitle = document.getElementById("dayTitle");

    const activityCount = document.getElementById("activityCount");

    const dayActivities = activities[day];

    dayTitle.textContent = `Day ${day} Activities`;

    activityCount.textContent =
        `${dayActivities.length} Activities`;

    activityList.innerHTML = "";

    if (dayActivities.length === 0) {

        activityList.innerHTML =
            `<div class="empty-message">
                No activities added for this day yet.
             </div>`;

        return;
    }

    dayActivities.forEach((activity, index) => {

        const card = document.createElement("div");

        card.className = "activity-card";

        const top = document.createElement("div");
        top.className = "activity-top";

        const time = document.createElement("span");
        time.className = "activity-time";
        time.textContent = "◷ " + activity.time;

        const number = document.createElement("span");
        number.className = "activity-number";
        number.textContent = `Activity ${index + 1}`;

        top.append(time, number);

        const title = document.createElement("h3");
        title.textContent = activity.name;

        const description = document.createElement("p");
        description.textContent = activity.description;

        const location = document.createElement("div");
        location.className = "location";
        location.textContent = "⌖ " + activity.location;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete Activity";

        deleteButton.addEventListener("click", () => {

            activities[day].splice(index, 1);

            displayActivities(day);

        });

        card.append(
            top,
            title,
            description,
            location,
            deleteButton
        );

        activityList.appendChild(card);

    });

}

// Day selection

document.querySelectorAll(".day-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".day-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentDay = Number(button.dataset.day);

        displayActivities(currentDay);

    });

});

// Add new activity

const activityForm = document.getElementById("activityForm");

activityForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("activityName").value.trim();

    const time = document.getElementById("activityTime").value;

    const location = document.getElementById("activityLocation").value.trim();

    const description = document.getElementById("activityDescription").value.trim();

    const day = Number(document.getElementById("activityDay").value);

    if (!name || !time || !location || !description) {
        alert("Please fill in all the fields.");
        return;
    }

    activities[day].push({
        time: time,
        name: name,
        location: location,
        description: description
    });

    activityForm.reset();

    currentDay = day;

    document.querySelectorAll(".day-btn").forEach(button => {

        button.classList.toggle(
            "active",
            Number(button.dataset.day) === day
        );

    });

    displayActivities(day);

    alert("Activity added successfully!");

});

// Initial display

displayActivities(currentDay);
