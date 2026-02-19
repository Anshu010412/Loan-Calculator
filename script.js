function calculateEMI() {
  const price = parseFloat(document.getElementById("amount").value);
  const annualRate = parseFloat(document.getElementById("rate").value);
  const years = parseFloat(document.getElementById("years").value);

  if (!price || !annualRate || !years) {
    document.getElementById("result").innerText = "Please Enter All Value";
    return;
  }


const R = annualRate / 12 / 100; //calculate monthly intrest

const N = years * 12; //total month calculate

const EMI = (price * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);

document.getElementById("result").innerText = `Your Monthly EMI is ${EMI.toFixed(2)}`;

}