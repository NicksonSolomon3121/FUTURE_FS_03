const form = document.querySelector("form");

form.addEventListener("submit", function(event){

    event.preventDefault();

    alert("Thank you for contacting PowerFit Gym! We will reach you soon.");

    form.reset();

});