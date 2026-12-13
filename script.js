// Jennifer Firenz 2026,12,10 file=script.js


// Locate the resume print button.

const printButton =
    document.getElementById("printResume");

// Check that the button exists on the current page.

if (printButton) {

    // Listen for a user clicking the button.

    printButton.addEventListener("click", function () {

        // Open the browser's print dialog.

        window.print();

    });

}

// ========================================
// RESPONSIVE MOBILE NAVIGATION
// Jennifer Firenz
// ========================================

// Locate navigation elements

const mobileNav = document.getElementById("mainNav");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Verify that the elements exist

if (mobileNav && menuToggle && navLinks) {

    mobileNav.classList.add("js-enabled");

    // Listen for a click on the menu button

    menuToggle.addEventListener("click", function () {

        // Open or close the navigation menu

        const isOpen = navLinks.classList.toggle("open");

        // Update accessibility information

        menuToggle.setAttribute("aria-expanded", isOpen);

        // Change the button text

        menuToggle.textContent = isOpen
            ? "\u2715 Close Menu"
            : "\u2630 Menu";

    });

}



// ========================================
// INTERACTIVE CONTACT FORM
// Jennifer Firenz
// ========================================

// Locate contact form elements

const contactForm =
    document.getElementById("contactForm");

const sendMessage =
    document.getElementById("sendMessage");

const contactPreview =
    document.getElementById("contactPreview");

const formStatus =
    document.getElementById("formStatus");


// Store the date and time of the click

let clickDateTime = "";


// FUNCTION 1 - Display entered information


// Display submitted information using an array and loop

function displayContactData(data) {

    const preview =
        document.getElementById("contactPreview");

    // Array containing contact information

    const contactDetails = [

        "First Name: " + data.firstName,

        "Last Name: " + data.lastName,

        "Email: " + data.email,

        "Message: " + data.message,

        "Date and Time: " +
            new Date(data.submittedAt).toLocaleString()

    ];

    // Initialize the output variable

    let output = "Contact Message Summary\n\n";

    // Loop through the array and format the data

    for (let i = 0; i < contactDetails.length; i++) {

        output += contactDetails[i] + "\n";

    }

    // Display the array information in the DIV

    if (preview) {

        preview.textContent = output;

        preview.hidden = false;

    }

}


// FUNCTION 2 - Display confirmation

function showConfirmation(message) {

    if (formStatus) {

        formStatus.textContent = message;

    } else {

        alert(message);

    }

}


// FUNCTION 3 - Save information as JSON

function saveContactData(data) {

    // Convert JavaScript object to JSON

    const jsonData =
        JSON.stringify(data, null, 4);

    // Display JSON in the console

    console.log("Contact form data prepared:");
    console.log(jsonData);

// Retrieve existing local records

const storedMessages =
    localStorage.getItem("contactMessages");

// Convert stored JSON into JavaScript data

const parsedMessages = storedMessages
    ? JSON.parse(storedMessages)
    : [];

// Ensure the stored data is an array

const messages = Array.isArray(parsedMessages)
    ? parsedMessages
    : [parsedMessages];

    // Add new contact message

    messages.push(data);

    // Convert array into JSON

    const allMessages =
        JSON.stringify(messages, null, 4);

    // Save JSON in local browser storage

    localStorage.setItem(
        "contactMessages",
        allMessages
    );

    // Create downloadable JSON file

    const jsonFile = new Blob(
        [allMessages],
        { type: "application/json" }
    );

    const fileURL =
        URL.createObjectURL(jsonFile);

    const downloadLink =
        document.createElement("a");

    downloadLink.href = fileURL;

    downloadLink.download =
        "contactMessages.json";

    document.body.appendChild(downloadLink);

    downloadLink.click();

    downloadLink.remove();

    setTimeout(function () {

        URL.revokeObjectURL(fileURL);

    }, 1000);

    console.log("Contact data saved locally.");

}


// FUNCTION 4 - Prepare email

function prepareContactEmail(data) {

    const recipient = "firecr38Z@gmail.com";

    const subject =
        "Firenz Digital - Contact Form";

    const emailBody =
        "New message from Firenz Digital\n\n" +

        "First Name: " + data.firstName + "\n" +

        "Last Name: " + data.lastName + "\n" +

        "Email: " + data.email + "\n\n" +

        "Message:\n" + data.message + "\n\n" +

        "Submitted: " + data.submittedAt;

    const mailtoLink =
        "mailto:" + recipient +

        "?subject=" +
        encodeURIComponent(subject) +

        "&body=" +
        encodeURIComponent(emailBody);

    console.log(
        "Contact data passed to email application."
    );

    window.location.href = mailtoLink;

}

//=====================================
// CONTACT BUTTON - CLICK EVENT LISTENER
//**************************************
if (contactForm && sendMessage) {

    sendMessage.addEventListener(
        "click", function () {

        // Record the exact date and time

        clickDateTime =
            new Date().toISOString();

        console.log(
            "Send Message button clicked:",
            clickDateTime
        );

    });


    // CONTACT FORM - SUBMIT EVENT LISTENER

    contactForm.addEventListener(
        "submit", function (event) {

        event.preventDefault();

        // Collect information

        const firstName =
            document.getElementById(
                "firstName"
            ).value.trim();

        const lastName =
            document.getElementById(
                "lastName"
            ).value.trim();

        const email =
            document.getElementById(
                "contactEmail"
            ).value.trim();

        const message =
            document.getElementById(
                "contactMessage"
            ).value.trim();


        // IF-THEN CONDITION - VALIDATION

        if (!firstName || !lastName ||
            !email || !message) {

            showConfirmation(
                "Please complete all required fields."
            );

            return;

        }

        if (!contactForm.reportValidity()) {

            return;

        }


        // Create JavaScript object

        const contactMessage = {

            id: Date.now(),

            firstName: firstName,

            lastName: lastName,

            email: email,

            message: message,

            submittedAt: clickDateTime ||
                new Date().toISOString()

        };

        clickDateTime = "";


        // Display information in the DIV

        displayContactData(contactMessage);


        // Save JSON and show confirmation

        try {

            saveContactData(contactMessage);

            showConfirmation(
                "Message saved locally. " +
                "Please send it from your " +
                "email application."
            );

        } catch (error) {

            console.error(error);

            showConfirmation(
                "Unable to save JSON. " +
                "You can still send your email."
            );

        }
    // Reset the contact form

        contactForm.reset();

        // Explicitly clear all entry fields

        document.getElementById("firstName").value = "";
        document.getElementById("lastName").value = "";
        document.getElementById("contactEmail").value = "";
        document.getElementById("contactMessage").value = "";

        // Confirm that the reset function was reached

        console.log("Contact form cleared successfully.");

        // Open email application

        prepareContactEmail(contactMessage);
    });

}

//================================
// MINI LATTE BACK-TO-TOP FUNCTION
//================================

// Locate the button and navigation bar

const backToTop = document.getElementById("backToTop");
const topNavigation = document.getElementById("mainNav");


// Verify that the elements exist

if (backToTop && topNavigation) {

    // Determine when the button should appear

    function updateBackToTop() {

        backToTop.hidden = window.scrollY <= 250;
    }

    // Monitor scrolling

    window.addEventListener("scroll", updateBackToTop);
    updateBackToTop();

    // Scroll back to the navigation bar

    backToTop.addEventListener("click", function () {

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        topNavigation.scrollIntoView({

            behavior: reduceMotion ? "instant" : "smooth",

            block: "start"

        });

        // Return keyboard focus to navigation

        topNavigation.setAttribute("tabindex", "-1");

        topNavigation.focus({ preventScroll: true });

    });

}

