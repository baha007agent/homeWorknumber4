console.log("");
console.log("------------------numberOne-----------------------------------");
const arr = [100, 150, 200, 250, 300, 350]

arr.map((el) => {
  let res = (` ${el * 87.45},`);
  console.log(`${el}$--> ${res}сом `);
})


console.log("");
console.log("------------------numberTwo-----------------------------------");


const arr2 = [5, 4, 3, 4, 5, 3, 4, 3, 4, 5, 5]
let resArr = []
arr2.map((el) => {
  switch (el) {
    case 5:
      resArr += "A, "
      break;
    case 4:
      resArr += "B, "
      break;
    case 3:
      resArr += "C, "
      break;
  }
})
console.log(`${arr2} --> ${resArr}`);

console.log("");
console.log("------------------numberThree-----------------------------------");

const arr3 = ["🇺🇸4155552671", "🇺🇸2125558392", "🇺🇸3055551299", "🇩🇪0301234567", "🇩🇪0897654321", "🇩🇪0409876543", "🇰🇬312123456", "🇰🇬551987654", "🇰🇬770456789", "🇷🇺4951234567"]

let resArr3 = []

arr3.map((el) => {
  if (el.includes("🇺🇸")) {
    resArr3 += el.replace("🇺🇸", " +1 ")
  } else if (el.includes("🇩🇪")) {
    resArr3 += el.replace("🇩🇪", " +47 ")
  } else if (el.includes("🇰🇬")) {
    resArr3 += el.replace("🇰🇬", " +996 ")
  } else if (el.includes("🇷🇺")) {
    resArr3 += el.replace("🇷🇺", " +7 ")
  }
})

console.log(resArr3);

console.log("");
console.log("------------------numberFour-----------------------------------");


const arr4 = ["0700 123 456", "0770 234 567", "0550 345 678", "0551 456 789", "0555 567 890", "0705 678 901", "0707 789 012", "0755 890 123", "0500 901 234", "0505 012 345"]

const resArr4 = arr4.filter((el) => el[2] === "5")
console.log(resArr4);

console.log("");
console.log("------------------numberFive-----------------------------------");



const arr5 = ["01 KG 123 ABC", "02 KG 456 DEF", "03 KG 789 GHI", "01 KG 321 JKL", "05 KG 654 MNO", "06 KG 987 PQR", "07 KG 111 STU", "01 KG 222 VWX", "09 KG 333 YZA", "01 KG 444 BCD"]

let resArr5 = arr5.filter((el) => el.slice(0, 2) === "01")

console.log(resArr5);
