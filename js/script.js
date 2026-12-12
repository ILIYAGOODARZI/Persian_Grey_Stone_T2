// Shared JavaScript interactions for Persian Grey Stone.
document.addEventListener("DOMContentLoaded", function () {
  // Toggle the responsive navigation menu on smaller screens.
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Validate the quotation form and display an on-page confirmation.
  // This is a front-end demonstration; it does not transmit or save data.
  const quoteForm = document.getElementById("quoteForm");
  const formMessage = document.getElementById("formMessage");
  if (quoteForm && formMessage) {
    quoteForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!quoteForm.checkValidity()) {
        quoteForm.reportValidity();
        return;
      }
      const customerName = document.getElementById("name").value.trim();
      formMessage.textContent = "Thank you, " + customerName + ". Your enquiry has been checked in this demo. No information has been sent.";
      quoteForm.reset();
    });
  }
});
