

// The days of the week are: "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
function getDayName(dateString) {
    let dayName;
    // Write your code here
    const day = new Date(dateString).getDay();
    const days = {0: "Sunday", 1: "Monday", 2: "Tueday", 3: "Wednesday", 4: "Thursday", 5: "Friday", 6: "Saturday"};
    dayName = days[day];
    return dayName;
}
