const buttons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll("[data-type]");
const filterMessage = document.querySelector("#filter-message");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const choice = button.getAttribute("data-filter");

    buttons.forEach(function (other) {
      other.setAttribute("aria-pressed", "false");
    });
    button.setAttribute("aria-pressed", "true");

    projects.forEach(function (project) {
      if (choice === "all" || project.getAttribute("data-type") === choice) {
        project.hidden = false;
      } else {
        project.hidden = true;
      }
    });

    if (choice === "all") {
      filterMessage.textContent = "Showing all projects.";
    } else {
      filterMessage.textContent = "Showing " + choice + " projects only.";
    }
  });
});

const form = document.querySelector("#contact-form");

if (form) {
  const inputs = form.querySelectorAll("input, select, textarea");
  const formMessage = document.querySelector("#form-message");

  function checkInput(input) {
    const error = document.querySelector("#" + input.id + "-error");
    const value = input.value.trim();
    let problem = "";

    if (value === "") {
      problem = "Please fill in this field.";
    } else if (input.type === "email" && !/^\S+@\S+\.\S+$/.test(value)) {
      problem = "Please enter a real email, like name@example.com.";
    }

    if (problem === "") {
      error.textContent = "";
      error.hidden = true;
      input.removeAttribute("aria-invalid");
      return true;
    }

    error.textContent = problem;
    error.hidden = false;
    input.setAttribute("aria-invalid", "true");
    return false;
  }

  inputs.forEach(function (input) {
    input.addEventListener("input", function () {
      if (input.getAttribute("aria-invalid") === "true") {
        checkInput(input);
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let firstBad = null;
    inputs.forEach(function (input) {
      const ok = checkInput(input);
      if (!ok && firstBad === null) {
        firstBad = input;
      }
    });

    if (firstBad !== null) {
      formMessage.textContent = "Please fix the errors above.";
      firstBad.focus();
    } else {
      formMessage.textContent = "Thanks! Your message passed the checks. (This is a demo form, so nothing was actually sent.)";
      form.reset();
    }
  });
}
