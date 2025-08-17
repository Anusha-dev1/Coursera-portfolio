// Modal functionality
const modals = document.querySelectorAll(".modal");
const modalBtns = document.querySelectorAll(".modal-btn");
const closes = document.querySelectorAll(".close");

// Open modal
modalBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const modal = document.getElementById(btn.dataset.modal);
    modal.style.display = "block";
  });
});

// Close modal
closes.forEach(span => {
  span.addEventListener("click", () => {
    span.parentElement.parentElement.style.display = "none";
  });
});

// Close modal when clicking outside
window.addEventListener("click", e => {
  modals.forEach(modal => {
    if (e.target === modal) modal.style.display = "none";
  });
});
