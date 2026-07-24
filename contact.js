const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {
            alert("Please fill in all required fields.");
            return;
        }

        const submission = {
            name,
            email,
            subject,
            message
        };

        let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

        submissions.push(submission);

        localStorage.setItem("submissions", JSON.stringify(submissions));

        alert("Message submitted successfully!");

        form.reset();
    });
}
const submissionList = document.getElementById("submissionList");

if (submissionList) {
    const submissions = JSON.parse(localStorage.getItem("submissions")) || [];

    if (submissions.length === 0) {
        submissionList.innerHTML = `<div class="no-data"><h2>No submissions yet.</h2></div>`;
    } else {
        submissions.forEach((item, index) => {
    submissionList.innerHTML += `
        <div class="submission-card">
            <h3>${item.name}</h3>
            <p><strong>Email:</strong> ${item.email}</p>
            <p><strong>Subject:</strong> ${item.subject}</p>
            <p><strong>Message:</strong> ${item.message}</p>

            <button class="delete-btn" onclick="deleteSubmission(${index})">
                Delete
            </button>
        </div>
            `;
        });
    }
}
function deleteSubmission(index) {

    let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

    submissions.splice(index, 1);

    localStorage.setItem("submissions", JSON.stringify(submissions));

    location.reload();

}