
var filterButtons = document.querySelectorAll(".filter-btn");
var filterStatus = document.querySelector("#filter-status");
 
if (filterButtons.length > 0) {
  var projectGroups = document.querySelectorAll("[data-category]");
 
  for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
      var choice = this.getAttribute("data-filter");
 
      for (var j = 0; j < filterButtons.length; j++) {
        filterButtons[j].setAttribute("aria-pressed", "false");
      }
      this.setAttribute("aria-pressed", "true");
 
      for (var k = 0; k < projectGroups.length; k++) {
        var category = projectGroups[k].getAttribute("data-category");
        if (choice === "all" || choice === category) {
          projectGroups[k].hidden = false;
        } else {
          projectGroups[k].hidden = true;
        }
      }
 
      if (choice === "all") {
        filterStatus.textContent = "Showing all project groups.";
      } else {
        filterStatus.textContent = "Showing " + choice + " projects only.";
      }
    });
  }
}
 
var form = document.querySelector("#contact-form");
 
if (form) {
  var formStatus = document.querySelector("#form-status");
  var fields = form.querySelectorAll("input, select, textarea");
 
  var names = {
    name: "your full name",
    email: "your email address",
    topic: "a topic",
    message: "a message"
  };
 
  function checkField(field) {
    var errorBox = document.querySelector("#" + field.id + "-error");
    var message = "";
 
    if (field.value.trim() === "") {
      message = "Please enter " + names[field.id] + ".";
    } else if (field.type === "email") {
      var at = field.value.indexOf("@");
      var dot = field.value.lastIndexOf(".");
      if (at < 1 || dot < at + 2 || dot === field.value.length - 1) {
        message = "Please enter a real email address, like name@example.com.";
      }
    }
 
    if (message === "") {
      errorBox.textContent = "";
      errorBox.hidden = true;
      field.removeAttribute("aria-invalid");
      return true;
    } else {
      errorBox.textContent = message;
      errorBox.hidden = false;
      field.setAttribute("aria-invalid", "true");
      return false;
    }
  }
 
  for (var a = 0; a < fields.length; a++) {
    fields[a].addEventListener("input", recheck);
    fields[a].addEventListener("change", recheck);
  }
 
  function recheck() {
    if (this.getAttribute("aria-invalid") === "true") {
      checkField(this);
    }
  }
 
  form.addEventListener("submit", function (event) {
    event.preventDefault();
 
    var firstBad = null;
    for (var b = 0; b < fields.length; b++) {
      var ok = checkField(fields[b]);
      if (!ok && firstBad === null) {
        firstBad = fields[b];
      }
    }
 
    if (firstBad !== null) {
      formStatus.textContent = "Please fix the errors above.";
      firstBad.focus();
    } else {
      formStatus.textContent = "Thanks! Your message was sent.";
      form.reset();
    }
  });
}
