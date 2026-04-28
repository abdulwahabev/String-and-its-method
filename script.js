let originalDataBox =
  "I love my country pakistan. <br /> I like my city faisalabad. <br /> I love my homeland.";

document.getElementById("originalString").innerHTML = originalDataBox;
document.getElementById("originalString").style.textAlign = "center";
document.getElementById("originalString").style.fontSize = "18px";

// lower case
document.getElementById("lowerFormat").addEventListener("click", () => {
  let nameLowerFormat = originalDataBox.toLowerCase();
  console.log(nameLowerFormat);
  document.getElementById("outputResult").innerHTML = nameLowerFormat;
  document.getElementById("outputResult").style.display = "flex";
  document.getElementById("outputResult").style.justifyContent = "center";
  document.getElementById("outputResult").style.alignItems = "center";
});

// upper case
document.getElementById("Uppercase").addEventListener("click", () => {
  let nameUpperFormat = originalDataBox.toUpperCase();
  console.log(nameUpperFormat);
  document.getElementById("outputResult").innerHTML = nameUpperFormat;
  document.getElementById("outputResult").style.display = "flex";
  document.getElementById("outputResult").style.justifyContent = "center";
  document.getElementById("outputResult").style.alignItems = "center";
});

// Capitalize methods
document.getElementById("capitalizecase").addEventListener("click", () => {
  let nameLowerText = originalDataBox.toLowerCase();
  console.log(nameLowerText);

  document.getElementById("outputResult").innerHTML = nameLowerText;
  document.getElementById("outputResult").style.textTransform = "capitalize";
  document.getElementById("outputResult").style.display = "flex";
  document.getElementById("outputResult").style.justifyContent = "center";
  document.getElementById("outputResult").style.alignItems = "center";
});

// Button Formatting
document.getElementById("formattingCase").addEventListener("click", () => {
  let formattedText = originalDataBox.toLowerCase();
  document.getElementById("outputResult").innerHTML = formattedText;
  document.getElementById("outputResult").style.textTransform = "capitalize";
  document.getElementById("outputResult").style.textAlign = "center";
});

//  Cities Array for print all city
let cities = ["Faisalabad", "Lahore", "Karachi", "Islamabad", "Rawalpindi"];

document.getElementById("showCity").addEventListener("click", () => {
  let result = "";
  for (let i = 0; i < cities.length; i++) {
    result += cities[i] + "<br>";
  }
  document.getElementById("outputResult").innerHTML = result;
  document.getElementById("outputResult").style.display = "flex";
  document.getElementById("outputResult").style.justifyContent = "center";
});

//  Add Your City
document.getElementById("cityList").addEventListener("click", () => {
  let city = document.getElementById("textInput").value.trim();
  if (city !== "") {
    cities.push(city);
    document.getElementById("outputResult").innerText =
      `"${city}" added successfully.`;
  }
});

//  Check Your City 
document.getElementById("adderListCity").addEventListener("click", () => {
  let city = document.getElementById("textInput").value.trim().toLowerCase();
  let found = cities.some((c) => c.toLowerCase() === city);

  document.getElementById("outputResult").innerText = found
    ? `"${city}" is in the list.`
    : `"${city}" is not in the list.`;
});

//  Find This Word 
let text = "Hello world, welcome to JavaScript programming.";

document.getElementById("searchWord").addEventListener("click", () => {
  let word = document.getElementById("textInput").value.trim();

  document.getElementById("outputResult").innerText = text
    .toLowerCase()
    .includes(word.toLowerCase())
    ? `Word "${word}" found.`
    : `Word "${word}" not found.`;
});

//  Replace This Word 
document.getElementById("simpleAlert").onclick = function () {
  let word = document.getElementById("textInput").value;
  let text = "Hello world";
  document.getElementById("outputResult").innerText =
    text.replace("world", word);
};