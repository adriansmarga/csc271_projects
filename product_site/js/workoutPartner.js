class WorkoutPartner {
    constructor(name, age, fitnessGoal, workoutType, availability, experience) {
        this.name = name;
        this.age = age;
        this.fitnessGoal = fitnessGoal;
        this.workoutType = workoutType;
        this.availability = availability;
        this.experience = experience;
    }

    updateGoal(newGoal) {
        this.fitnessGoal = newGoal;
    }

    updateAvailability(newAvailability) {
        this.availability = newAvailability;
    }

    displayProfile() {
        return `
            <div class="partner-card">
                <div class="partner-avatar">
                    ${this.name.charAt(0)}
                </div>

                <h3>${this.name}, ${this.age}</h3>

                <p><strong>Fitness Goal:</strong> ${this.fitnessGoal}</p>
                <p><strong>Workout:</strong> ${this.workoutType}</p>
                <p><strong>Availability:</strong> ${this.availability}</p>
                <p><strong>Experience:</strong> ${this.experience}</p>

                <button class="partner-button"
                    onclick="sendRequest('${this.name}')">
                    Send Partner Request
                </button>
            </div>
        `;
    }
}

var partner1 = new WorkoutPartner(
    "Alex", 21, "Build Muscle",
    "Weightlifting", "Evenings", "Intermediate"
);

var partner2 = new WorkoutPartner(
    "Sarah", 20, "Lose Weight",
    "Cardio", "Mornings", "Beginner"
);

var partner3 = new WorkoutPartner(
    "Michael", 22, "Build Strength",
    "Powerlifting", "Afternoons", "Advanced"
);

document.getElementById("partner-profiles").innerHTML =
    partner1.displayProfile() +
    partner2.displayProfile() +
    partner3.displayProfile();

function sendRequest(name) {
    alert("Your workout partner request to " + name + " has been sent!");
}
