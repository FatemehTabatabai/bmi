const height = document.getElementById("inputone");
const weight = document.getElementById("inputtwo");
const btn = document.getElementById("btnn");
const result = document.getElementById("inputend");
const end = document.getElementById("end");
document.getElementById("btnn").addEventListener("click", function () {
  const height = Number(document.getElementById("inputone").value) / 100;
  const weight = Number(document.getElementById("inputtwo").value);
  const bmi = weight / (height * height);
  document.getElementById("inputend").value = bmi.toFixed(2);
  let condition = "";
  if (bmi < 18.5) {
    condition = "Underweight";
  } else if (bmi >= 18.5 && bmi < 25) {
    condition = "Normal weight";
  } else if (bmi >= 25 && bmi < 30) {
    condition = "Overweight";
  } else {
    condition = "Obesity";
  }
  document.getElementById("end").textContent = "Weight Condition: " + condition;
});
