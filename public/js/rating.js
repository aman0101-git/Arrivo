const form = document.getElementById("review-form");
const ratingInputs = document.querySelectorAll("input[name='review[rating]']");
const ratingError = document.getElementById("rating-error");

form.addEventListener("submit", function (event) {
    let isChecked = false;
    ratingInputs.forEach(input => {
        if (input.checked) {
            isChecked = true;
        }
    });

    if (!isChecked) {
        event.preventDefault(); // stop form submission
        ratingError.style.display = "inline"; // show error message
    } else {
        ratingError.style.display = "none"; // hide if fixed
    }
});