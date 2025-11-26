window.onload = () => {
    const btn = document.getElementById("btn");
    btn.addEventListener("click", calculateBMI);
};

function calculateBMI() {
    const height = document.querySelector("#Height").value;
    const weight = document.querySelector("#Weight").value;
    const result = document.querySelector(".Result");

    if (!height || isNaN(height) || height <= 0) {
        result.innerText = "Please enter a valid height";
        return;
    } 
    if (!weight || isNaN(weight) || weight <= 0) {
        result.innerText = "Please enter a valid weight";
        return;
    }

    const bmi = weight / ((height * height) / 10000);
    const bmiRounded = bmi.toFixed(2);

    if (bmi < 18.5) {
        result.innerText = `Your BMI is ${bmiRounded} : underweight`;
    } 
    else if (bmi < 24.9) {
        result.innerText = `Your BMI is ${bmiRounded} : normal`;
    } 
    else if (bmi < 29.9) {
        result.innerText = `Your BMI is ${bmiRounded} : overweight`;
    } 
    else {
        result.innerText = `Your BMI is ${bmiRounded} : obese`;
    }
}
