// Function to calculate age
function calculateAge(birthdate) {
  const today = new Date();
  const birth = new Date(birthdate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

// Add age to About section
document.addEventListener("DOMContentLoaded", () => {
  const birthdate = "2007-06-01"; // Change if needed
  document.getElementById("age").textContent = `🎂 Age: ${calculateAge(birthdate)} years old`;
});
