let Sidebar = document.querySelector(".sidebar");

let Records = document.querySelector(".Records");
let Analysis = document.querySelector(".Analysis");
let Budgets = document.querySelector(".Budgets");
let Savings = document.querySelector(".Savings");
let FAQ = document.querySelector(".FAQ");
let Settings = document.querySelector(".Settings");

let menuicon = document.querySelector(".menubar");
let leaveoption = document.querySelector(".leaveoption");

leaveoption.addEventListener("click", () => {
  Sidebar.style.display = "none";
});

menuicon.addEventListener("click", () => {
  Sidebar.style.display = "flex";
  Sidebar.style.position = "absolute";
  Sidebar.style.position = "fixed";
});

let INCOME = 0;
let EXPENSE = 0;
let BALANCE = 0;
// balancemoneyamount.innerHTML = "Rs." + BALANCE
let TransactionArray = [];
const categories = [
  "Shopping |",
  "Food |",
  "Entertainment |",
  "Home |",
  "Education |",
  "Sports |",
  "Transportation |",
  "Health |",
  "Phone",
];
// let expenseChartArray = [0, 0, 0, 0, 0, 0, 0, 0, 0]
let expenseChartArray = new Array(9).fill(0);

// document.querySelector(".shoppingbaramount").innerHTML = "Rs. " + expenseChartArray[0];

let incomeadd = document.querySelector(".incomeadd");
let expenseadd = document.querySelector(".expenseadd");
let incomepage = document.querySelector(".incomepage");
let expensepage = document.querySelector(".expensepage");
let moneyrecordsdata = document.querySelector(".moneyrecordsData1");

expenseadd.addEventListener("click", () => {
  incomeadd.style.border = "3px solid black";
  expenseadd.style.border = "3px solid #ADCED3";
  incomeadd.style.backgroundColor = "white";
  expenseadd.style.backgroundColor = "#90e0ef";
  incomepage.style.display = "none";
  expensepage.style.display = "block";
  moneyrecordsdata.style.display = "none";
});

incomeadd.addEventListener("click", () => {
  incomeadd.style.border = "3px solid #ADCED3";
  expenseadd.style.border = "3px solid black";
  incomeadd.style.backgroundColor = "#90e0ef";
  expenseadd.style.backgroundColor = "white";
  incomepage.style.display = "block";
  expensepage.style.display = "none";
  moneyrecordsdata.style.display = "none";
});

let salaryinput = document.querySelector(".salaryInput");
let salary = document.querySelector(".salary");
let salaryname = document.querySelector(".salaryName");
let salaryicon = document.querySelector(".salaryicon");

let investmentsinput = document.querySelector(".investmentsInput");
let investments = document.querySelector(".investments");
let investmentsname = document.querySelector(".investmentsName");
let investmentsicon = document.querySelector(".investmentsicon");

let parttimeinput = document.querySelector(".partTimeInput");
let parttime = document.querySelector(".partTime");
let parttimename = document.querySelector(".partTimeName");
let parttimeicon = document.querySelector(".partTimeicon");

let rentalinput = document.querySelector(".rentalInput");
let rental = document.querySelector(".rental");
let rentalname = document.querySelector(".rentalName");
let rentalicon = document.querySelector(".rentalicon");

let bonusinput = document.querySelector(".bonusInput");
let bonus = document.querySelector(".bonus");
let bonusname = document.querySelector(".bonusName");
let bonusicon = document.querySelector(".bonusicon");

let othersinput = document.querySelector(".othersInput");
let others = document.querySelector(".others");
let othersname = document.querySelector(".othersName");
let othersicon = document.querySelector(".othersicon");

let input = "";

salaryinput.addEventListener("change", () => {
  salary.style.border = "3px solid #1A73E8";
  salaryname.style.color = "#1A73E8";
  salaryicon.style.color = "#1A73E8";

  investments.style.border = "3px solid black";
  investmentsicon.style.color = "black";
  investmentsname.style.color = "black";

  parttime.style.border = "3px solid black";
  parttimeicon.style.color = "black";
  parttimename.style.color = "black";

  rental.style.border = "3px solid black";
  rentalicon.style.color = "black";
  rentalname.style.color = "black";

  bonus.style.border = "3px solid black";
  bonusicon.style.color = "black";
  bonusname.style.color = "black";

  others.style.border = "3px solid black";
  othersicon.style.color = "black";
  othersname.style.color = "black";

  input = "Salary";
  console.log(input);
});

investmentsinput.addEventListener("change", () => {
  investments.style.border = "3px solid #1A73E8";
  investmentsname.style.color = "#1A73E8";
  investmentsicon.style.color = "#1A73E8";

  salary.style.border = "3px solid black";
  salaryicon.style.color = "black";
  salaryname.style.color = "black";

  parttime.style.border = "3px solid black";
  parttimeicon.style.color = "black";
  parttimename.style.color = "black";

  rental.style.border = "3px solid black";
  rentalicon.style.color = "black";
  rentalname.style.color = "black";

  bonus.style.border = "3px solid black";
  bonusicon.style.color = "black";
  bonusname.style.color = "black";

  others.style.border = "3px solid black";
  othersicon.style.color = "black";
  othersname.style.color = "black";

  input = "Investments";
  console.log(input);
});

parttimeinput.addEventListener("change", () => {
  parttime.style.border = "3px solid #1A73E8";
  parttimename.style.color = "#1A73E8";
  parttimeicon.style.color = "#1A73E8";

  salary.style.border = "3px solid black";
  salaryicon.style.color = "black";
  salaryname.style.color = "black";

  investments.style.border = "3px solid black";
  investmentsicon.style.color = "black";
  investmentsname.style.color = "black";

  rental.style.border = "3px solid black";
  rentalicon.style.color = "black";
  rentalname.style.color = "black";

  bonus.style.border = "3px solid black";
  bonusicon.style.color = "black";
  bonusname.style.color = "black";

  others.style.border = "3px solid black";
  othersicon.style.color = "black";
  othersname.style.color = "black";

  input = "Part-Time";
  console.log(input);
});

rentalinput.addEventListener("change", () => {
  rental.style.border = "3px solid #1A73E8";
  rentalname.style.color = "#1A73E8";
  rentalicon.style.color = "#1A73E8";

  salary.style.border = "3px solid black";
  salaryicon.style.color = "black";
  salaryname.style.color = "black";

  parttime.style.border = "3px solid black";
  parttimeicon.style.color = "black";
  parttimename.style.color = "black";

  investments.style.border = "3px solid black";
  investmentsicon.style.color = "black";
  investmentsname.style.color = "black";

  bonus.style.border = "3px solid black";
  bonusicon.style.color = "black";
  bonusname.style.color = "black";

  others.style.border = "3px solid black";
  othersicon.style.color = "black";
  othersname.style.color = "black";

  input = "Rental";
  console.log(input);
});

bonusinput.addEventListener("change", () => {
  bonus.style.border = "3px solid #1A73E8";
  bonusname.style.color = "#1A73E8";
  bonusicon.style.color = "#1A73E8";

  salary.style.border = "3px solid black";
  salaryicon.style.color = "black";
  salaryname.style.color = "black";

  parttime.style.border = "3px solid black";
  parttimeicon.style.color = "black";
  parttimename.style.color = "black";

  rental.style.border = "3px solid black";
  rentalicon.style.color = "black";
  rentalname.style.color = "black";

  investments.style.border = "3px solid black";
  investmentsicon.style.color = "black";
  investmentsname.style.color = "black";

  others.style.border = "3px solid black";
  othersicon.style.color = "black";
  othersname.style.color = "black";

  input = "Bonus";
  console.log(input);
});

othersinput.addEventListener("change", () => {
  others.style.border = "3px solid #1A73E8";
  othersname.style.color = "#1A73E8";
  othersicon.style.color = "#1A73E8";

  salary.style.border = "3px solid black";
  salaryicon.style.color = "black";
  salaryname.style.color = "black";

  parttime.style.border = "3px solid black";
  parttimeicon.style.color = "black";
  parttimename.style.color = "black";

  rental.style.border = "3px solid black";
  rentalicon.style.color = "black";
  rentalname.style.color = "black";

  bonus.style.border = "3px solid black";
  bonusicon.style.color = "black";
  bonusname.style.color = "black";

  investments.style.border = "3px solid black";
  investmentsicon.style.color = "black";
  investmentsname.style.color = "black";

  input = "Others";
  console.log(input);
});

let input1 = "";

let shoppinginput = document.querySelector(".shoppingInput");
let shopping = document.querySelector(".shopping");
let shoppingname = document.querySelector(".shoppingName");
let shoppingicon = document.querySelector(".shoppingicon");

let foodinput = document.querySelector(".foodInput");
let food = document.querySelector(".food");
let foodname = document.querySelector(".foodName");
let foodicon = document.querySelector(".foodicon");

let entertainmentinput = document.querySelector(".entertainmentInput");
let entertainment = document.querySelector(".entertainment");
let entertainmentname = document.querySelector(".entertainmentName");
let entertainmenticon = document.querySelector(".entertainmenticon");

let homeinput = document.querySelector(".homeInput");
let home = document.querySelector(".home");
let homename = document.querySelector(".homeName");
let homeicon = document.querySelector(".homeicon");

let educationinput = document.querySelector(".educationInput");
let education = document.querySelector(".education");
let educationname = document.querySelector(".educationName");
let educationicon = document.querySelector(".educationicon");

let sportsinput = document.querySelector(".sportsInput");
let sports = document.querySelector(".sports");
let sportsname = document.querySelector(".sportsName");
let sportsicon = document.querySelector(".sportsicon");

let transportationinput = document.querySelector(".transportationInput");
let transportation = document.querySelector(".transportation");
let transportationname = document.querySelector(".transportationName");
let transportationicon = document.querySelector(".transportationicon");

let healthinput = document.querySelector(".healthInput");
let health = document.querySelector(".health");
let healthname = document.querySelector(".healthName");
let healthicon = document.querySelector(".healthicon");

let phoneinput = document.querySelector(".phoneInput");
let phone = document.querySelector(".phone");
let phonename = document.querySelector(".phoneName");
let phoneicon = document.querySelector(".phoneicon");

shoppinginput.addEventListener("change", () => {
  shopping.style.border = "3px solid #1A73E8";
  shoppingname.style.color = "#1A73E8";
  shoppingicon.style.color = "#1A73E8";

  food.style.border = "3px solid black";
  foodicon.style.color = "black";
  foodname.style.color = "black";

  entertainment.style.border = "3px solid black";
  entertainmenticon.style.color = "black";
  entertainmentname.style.color = "black";

  home.style.border = "3px solid black";
  homeicon.style.color = "black";
  homename.style.color = "black";

  education.style.border = "3px solid black";
  educationicon.style.color = "black";
  educationname.style.color = "black";

  sports.style.border = "3px solid black";
  sportsicon.style.color = "black";
  sportsname.style.color = "black";

  transportation.style.border = "3px solid black";
  transportationicon.style.color = "black";
  transportationname.style.color = "black";

  health.style.border = "3px solid black";
  healthicon.style.color = "black";
  healthname.style.color = "black";

  phone.style.border = "3px solid black";
  phoneicon.style.color = "black";
  phonename.style.color = "black";

  input = "shopping";
  console.log(input);
});

foodinput.addEventListener("change", () => {
  food.style.border = "3px solid #1A73E8";
  foodname.style.color = "#1A73E8";
  foodicon.style.color = "#1A73E8";

  shopping.style.border = "3px solid black";
  shoppingicon.style.color = "black";
  shoppingname.style.color = "black";

  entertainment.style.border = "3px solid black";
  entertainmenticon.style.color = "black";
  entertainmentname.style.color = "black";

  home.style.border = "3px solid black";
  homeicon.style.color = "black";
  homename.style.color = "black";

  education.style.border = "3px solid black";
  educationicon.style.color = "black";
  educationname.style.color = "black";

  sports.style.border = "3px solid black";
  sportsicon.style.color = "black";
  sportsname.style.color = "black";

  transportation.style.border = "3px solid black";
  transportationicon.style.color = "black";
  transportationname.style.color = "black";

  health.style.border = "3px solid black";
  healthicon.style.color = "black";
  healthname.style.color = "black";

  phone.style.border = "3px solid black";
  phoneicon.style.color = "black";
  phonename.style.color = "black";

  input = "food";
  console.log(input);
});

entertainmentinput.addEventListener("change", () => {
  entertainment.style.border = "3px solid #1A73E8";
  entertainmentname.style.color = "#1A73E8";
  entertainmenticon.style.color = "#1A73E8";

  food.style.border = "3px solid black";
  foodicon.style.color = "black";
  foodname.style.color = "black";

  shopping.style.border = "3px solid black";
  shoppingicon.style.color = "black";
  shoppingname.style.color = "black";

  home.style.border = "3px solid black";
  homeicon.style.color = "black";
  homename.style.color = "black";

  education.style.border = "3px solid black";
  educationicon.style.color = "black";
  educationname.style.color = "black";

  sports.style.border = "3px solid black";
  sportsicon.style.color = "black";
  sportsname.style.color = "black";

  transportation.style.border = "3px solid black";
  transportationicon.style.color = "black";
  transportationname.style.color = "black";

  health.style.border = "3px solid black";
  healthicon.style.color = "black";
  healthname.style.color = "black";

  phone.style.border = "3px solid black";
  phoneicon.style.color = "black";
  phonename.style.color = "black";

  input = "entertainment";
  console.log(input);
});

homeinput.addEventListener("change", () => {
  home.style.border = "3px solid #1A73E8";
  homename.style.color = "#1A73E8";
  homeicon.style.color = "#1A73E8";

  food.style.border = "3px solid black";
  foodicon.style.color = "black";
  foodname.style.color = "black";

  entertainment.style.border = "3px solid black";
  entertainmenticon.style.color = "black";
  entertainmentname.style.color = "black";

  shopping.style.border = "3px solid black";
  shoppingicon.style.color = "black";
  shoppingname.style.color = "black";

  education.style.border = "3px solid black";
  educationicon.style.color = "black";
  educationname.style.color = "black";

  sports.style.border = "3px solid black";
  sportsicon.style.color = "black";
  sportsname.style.color = "black";

  transportation.style.border = "3px solid black";
  transportationicon.style.color = "black";
  transportationname.style.color = "black";

  health.style.border = "3px solid black";
  healthicon.style.color = "black";
  healthname.style.color = "black";

  phone.style.border = "3px solid black";
  phoneicon.style.color = "black";
  phonename.style.color = "black";

  input = "home";
  console.log(input);
});

educationinput.addEventListener("change", () => {
  education.style.border = "3px solid #1A73E8";
  educationname.style.color = "#1A73E8";
  educationicon.style.color = "#1A73E8";

  food.style.border = "3px solid black";
  foodicon.style.color = "black";
  foodname.style.color = "black";

  entertainment.style.border = "3px solid black";
  entertainmenticon.style.color = "black";
  entertainmentname.style.color = "black";

  home.style.border = "3px solid black";
  homeicon.style.color = "black";
  homename.style.color = "black";

  shopping.style.border = "3px solid black";
  shoppingicon.style.color = "black";
  shoppingname.style.color = "black";

  sports.style.border = "3px solid black";
  sportsicon.style.color = "black";
  sportsname.style.color = "black";

  transportation.style.border = "3px solid black";
  transportationicon.style.color = "black";
  transportationname.style.color = "black";

  health.style.border = "3px solid black";
  healthicon.style.color = "black";
  healthname.style.color = "black";

  phone.style.border = "3px solid black";
  phoneicon.style.color = "black";
  phonename.style.color = "black";

  input = "education";
  console.log(input);
});

sportsinput.addEventListener("change", () => {
  sports.style.border = "3px solid #1A73E8";
  sportsname.style.color = "#1A73E8";
  sportsicon.style.color = "#1A73E8";

  food.style.border = "3px solid black";
  foodicon.style.color = "black";
  foodname.style.color = "black";

  entertainment.style.border = "3px solid black";
  entertainmenticon.style.color = "black";
  entertainmentname.style.color = "black";

  home.style.border = "3px solid black";
  homeicon.style.color = "black";
  homename.style.color = "black";

  education.style.border = "3px solid black";
  educationicon.style.color = "black";
  educationname.style.color = "black";

  shopping.style.border = "3px solid black";
  shoppingicon.style.color = "black";
  shoppingname.style.color = "black";

  transportation.style.border = "3px solid black";
  transportationicon.style.color = "black";
  transportationname.style.color = "black";

  health.style.border = "3px solid black";
  healthicon.style.color = "black";
  healthname.style.color = "black";

  phone.style.border = "3px solid black";
  phoneicon.style.color = "black";
  phonename.style.color = "black";

  input = "sports";
  console.log(input);
});

transportationinput.addEventListener("change", () => {
  transportation.style.border = "3px solid #1A73E8";
  transportationname.style.color = "#1A73E8";
  transportationicon.style.color = "#1A73E8";

  food.style.border = "3px solid black";
  foodicon.style.color = "black";
  foodname.style.color = "black";

  entertainment.style.border = "3px solid black";
  entertainmenticon.style.color = "black";
  entertainmentname.style.color = "black";

  home.style.border = "3px solid black";
  homeicon.style.color = "black";
  homename.style.color = "black";

  education.style.border = "3px solid black";
  educationicon.style.color = "black";
  educationname.style.color = "black";

  sports.style.border = "3px solid black";
  sportsicon.style.color = "black";
  sportsname.style.color = "black";

  shopping.style.border = "3px solid black";
  shoppingicon.style.color = "black";
  shoppingname.style.color = "black";

  health.style.border = "3px solid black";
  healthicon.style.color = "black";
  healthname.style.color = "black";

  phone.style.border = "3px solid black";
  phoneicon.style.color = "black";
  phonename.style.color = "black";

  input = "transportation";
  console.log(input);
});

healthinput.addEventListener("change", () => {
  health.style.border = "3px solid #1A73E8";
  healthname.style.color = "#1A73E8";
  healthicon.style.color = "#1A73E8";

  food.style.border = "3px solid black";
  foodicon.style.color = "black";
  foodname.style.color = "black";

  entertainment.style.border = "3px solid black";
  entertainmenticon.style.color = "black";
  entertainmentname.style.color = "black";

  home.style.border = "3px solid black";
  homeicon.style.color = "black";
  homename.style.color = "black";

  education.style.border = "3px solid black";
  educationicon.style.color = "black";
  educationname.style.color = "black";

  sports.style.border = "3px solid black";
  sportsicon.style.color = "black";
  sportsname.style.color = "black";

  transportation.style.border = "3px solid black";
  transportationicon.style.color = "black";
  transportationname.style.color = "black";

  shopping.style.border = "3px solid black";
  shoppingicon.style.color = "black";
  shoppingname.style.color = "black";

  phone.style.border = "3px solid black";
  phoneicon.style.color = "black";
  phonename.style.color = "black";

  input = "health";
  console.log(input);
});
phoneinput.addEventListener("change", () => {
  phone.style.border = "3px solid #1A73E8";
  phonename.style.color = "#1A73E8";
  phoneicon.style.color = "#1A73E8";

  food.style.border = "3px solid black";
  foodicon.style.color = "black";
  foodname.style.color = "black";

  entertainment.style.border = "3px solid black";
  entertainmenticon.style.color = "black";
  entertainmentname.style.color = "black";

  home.style.border = "3px solid black";
  homeicon.style.color = "black";
  homename.style.color = "black";

  education.style.border = "3px solid black";
  educationicon.style.color = "black";
  educationname.style.color = "black";

  sports.style.border = "3px solid black";
  sportsicon.style.color = "black";
  sportsname.style.color = "black";

  transportation.style.border = "3px solid black";
  transportationicon.style.color = "black";
  transportationname.style.color = "black";

  health.style.border = "3px solid black";
  healthicon.style.color = "black";
  healthname.style.color = "black";

  shopping.style.border = "3px solid black";
  shoppingicon.style.color = "black";
  shoppingname.style.color = "black";

  input = "phone";
  console.log(input);
});

let add = document.querySelector(".add");
let data = document.querySelector(".data");
let moneyRecords = document.querySelector(".moneyRecords");
let addmainpage = document.querySelector(".addmainpage");
let cancelbtn = document.querySelector(".cancelbtn");
let cancelbtn1 = document.querySelector(".cancelbtn1");

add.addEventListener("click", () => {
  data.style.display = "none";
  moneyRecords.style.display = "none";
  addmainpage.style.display = "block";
  incomepage.style.display = "block";
  add.style.display = "none";
  moneyrecordsdata.style.display = "none";

  incomeadd.style.border = "3px solid #ADCED3";
  expenseadd.style.border = "3px solid black";
  incomeadd.style.backgroundColor = "#90e0ef";
  expenseadd.style.backgroundColor = "white";

  if ((incomeadd.style.border = "3px solid #ADCED3")) {
    expensepage.style.display = "none";
  } else {
    console.log("expense");
  }
});

cancelbtn.addEventListener("click", () => {
  add.style.display = "block";
  addmainpage.style.display = "none";
  data.style.display = "flex";

  if (number == 0) {
    moneyrecordsdata.style.display = "none";
    moneyRecords.style.display = "flex";
  } else if (number == 1) {
    moneyRecords.style.display = "none";
    moneyrecordsdata.style.display = "flex";
  }
});
cancelbtn1.addEventListener("click", () => {
  add.style.display = "block";
  addmainpage.style.display = "none";
  data.style.display = "flex";

  if (number == 0) {
    moneyrecordsdata.style.display = "none";
    moneyRecords.style.display = "flex";
  } else if (number == 1) {
    moneyRecords.style.display = "none";
    moneyrecordsdata.style.display = "flex";
  }
});

let incomemoneyamount = document.querySelector(".incomeAmount");
let expensemoneyamount = document.querySelector(".expensesAmount");
let balancemoneyamount = document.querySelector(".balanceAmount");

incomemoneyamount.value = "0";
// console.log(incomemoneyamount.value)

let enterbtn = document.querySelector(".enterbtn");
let noteinput = document.querySelector(".noteinput");
let dateinput = document.querySelector(".dateinput");
let amountinput = document.querySelector(".amountinput");

let enterbtn1 = document.querySelector(".enterbtn1");
let noteinput1 = document.querySelector(".noteinput1");
let dateinput1 = document.querySelector(".dateinput1");
let amountinput1 = document.querySelector(".amountinput1");

let incomerecords = document.querySelector(".incomerecords");
let expenserecords = document.querySelector(".expenserecords");

let number = 0;

enterbtn.addEventListener("click", (e) => {
  e.preventDefault();
  add.style.display = "block";
  addmainpage.style.display = "none";
  data.style.display = "flex";
  moneyrecordsdata.style.display = "flex";
  // moneyRecords.style.display = "flex";
  number = 1;

  note = noteinput.value;
  date = dateinput.value;
  amount = amountinput.value;

  console.log(note);
  console.log(date);
  console.log(amount);

  noteinput.value = "";
  amountinput.value = "";
  dateinput.value = "";

  let d = new Date(date);
  let dat = d.getDate();
  let year = d.getFullYear();
  let month = d.getMonth();
  let arr1 = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  if (input == "Salary") {
    let salarybox = document.createElement("div");
    salarybox.classList.add("salarybox");
    incomerecords.appendChild(salarybox);

    let salarydate = document.createElement("p");
    salarydate.classList.add("salarydate");
    salarydate.innerHTML = `${arr1[month]} ${dat} /${year}`;
    salarybox.appendChild(salarydate);

    let salarydiv = document.createElement("div");
    salarydiv.classList.add("salarydiv");
    salarybox.appendChild(salarydiv);

    let salarymoneyicon = document.createElement("i");
    salarymoneyicon.classList.add("ri-briefcase-line");
    salarymoneyicon.classList.add("salarymoneyicon");
    salarydiv.appendChild(salarymoneyicon);

    let salarymoneyname = document.createElement("p");
    salarymoneyname.classList.add("salarymoneyname");
    salarymoneyname.innerHTML = "Salary";
    salarydiv.appendChild(salarymoneyname);

    let salaryamount = document.createElement("p");
    salaryamount.innerHTML = "Rs. " + amount;
    salaryamount.classList.add("salaryamount");
    salarydiv.appendChild(salaryamount);

    let salarynote = document.createElement("p");
    salarynote.innerHTML = note;
    salarynote.classList.add("salarynote");
    salarybox.appendChild(salarynote);

    let deletebutton =document.createElement("button");
    deletebutton.classList.add("ri-delete-bin-6-line");
    deletebutton.classList.add("deletebutton");
    salarybox.appendChild(deletebutton);

    let deleteValue = Number(deletebutton.parentElement.children[1].lastElementChild.innerHTML.substring(4));
    TransactionArray.push({tag:note,
      date: d,
      amount: Number(amount),
      category: "Salary",
    });
    // let deleteValue = Number(deletebutton.parentElement.children[1].lastElementChild.innerHTML.substring(4));


    INCOME += Number(amount);
    incomemoneyamount.innerHTML = "Rs." + INCOME;

    BALANCE += Number(amount);
    balancemoneyamount.innerHTML = "Rs." + BALANCE;

    deletebutton.addEventListener("click", () => {
      salarybox.style.display = "none";
      INCOME -= deleteValue;
      incomemoneyamount.innerHTML = "Rs." + INCOME;

      BALANCE -= deleteValue;
      balancemoneyamount.innerHTML = "Rs." + BALANCE;
    })
  } else if (input == "Investments") {
    let salarybox = document.createElement("div");
    salarybox.classList.add("salarybox");
    incomerecords.appendChild(salarybox);

    let salarydate = document.createElement("p");
    salarydate.classList.add("salarydate");
    salarydate.innerHTML = `${arr1[month]} ${dat} /${year}`;
    salarybox.appendChild(salarydate);

    let salarydiv = document.createElement("div");
    salarydiv.classList.add("salarydiv");
    salarybox.appendChild(salarydiv);

    let salarymoneyicon = document.createElement("i");
    salarymoneyicon.classList.add("ri-line-chart-line");
    salarymoneyicon.classList.add("salarymoneyicon");
    salarydiv.appendChild(salarymoneyicon);

    let salarymoneyname = document.createElement("p");
    salarymoneyname.classList.add("salarymoneyname");
    salarymoneyname.innerHTML = "Investments";
    salarydiv.appendChild(salarymoneyname);

    let salaryamount = document.createElement("p");
    salaryamount.innerHTML = "Rs. " + amount;
    salaryamount.classList.add("salaryamount");
    salaryamount.style.marginLeft = "14.2vw";
    salarydiv.appendChild(salaryamount);

    let salarynote = document.createElement("p");
    salarynote.innerHTML = note;
    salarynote.classList.add("salarynote");
    salarybox.appendChild(salarynote);

    let deletebutton =document.createElement("button");
    deletebutton.classList.add("ri-delete-bin-6-line");
    deletebutton.classList.add("deletebutton");
    salarybox.appendChild(deletebutton);

    let deleteValue = Number(deletebutton.parentElement.children[1].lastElementChild.innerHTML.substring(4));
    TransactionArray.push({tag:note,
      date: d,
      amount: Number(amount),
      category: "Investments",
    });
    INCOME += Number(amount);
    incomemoneyamount.innerHTML = "Rs." + INCOME;

    BALANCE += Number(amount);
    balancemoneyamount.innerHTML = "Rs." + BALANCE;

    deletebutton.addEventListener("click", () => {
      salarybox.style.display = "none";
      INCOME -= deleteValue;
      incomemoneyamount.innerHTML = "Rs." + INCOME;

      BALANCE -= deleteValue;
      balancemoneyamount.innerHTML = "Rs." + BALANCE;

    })
  } else if (input == "Part-Time") {
    let salarybox = document.createElement("div");
    salarybox.classList.add("salarybox");
    incomerecords.appendChild(salarybox);

    let salarydate = document.createElement("p");
    salarydate.classList.add("salarydate");
    salarydate.innerHTML = `${arr1[month]} ${dat} /${year}`;
    salarybox.appendChild(salarydate);

    let salarydiv = document.createElement("div");
    salarydiv.classList.add("salarydiv");
    salarybox.appendChild(salarydiv);

    let salarymoneyicon = document.createElement("i");
    salarymoneyicon.classList.add("ri-file-history-line");
    salarymoneyicon.classList.add("salarymoneyicon");
    salarydiv.appendChild(salarymoneyicon);

    let salarymoneyname = document.createElement("p");
    salarymoneyname.classList.add("salarymoneyname");
    salarymoneyname.innerHTML = "Part-Time";
    salarydiv.appendChild(salarymoneyname);

    let salaryamount = document.createElement("p");
    salaryamount.innerHTML = "Rs. " + amount;
    salaryamount.classList.add("salaryamount");
    salaryamount.style.marginLeft = "15.5vw";
    // salaryamount.style.marginLeft = "13.8vw";
    salarydiv.appendChild(salaryamount);

    let salarynote = document.createElement("p");
    salarynote.innerHTML = note;
    salarynote.classList.add("salarynote");
    salarybox.appendChild(salarynote);

    let deletebutton =document.createElement("button");
    deletebutton.classList.add("ri-delete-bin-6-line");
    deletebutton.classList.add("deletebutton");
    salarybox.appendChild(deletebutton);

    let deleteValue = Number(deletebutton.parentElement.children[1].lastElementChild.innerHTML.substring(4));
    TransactionArray.push({tag:note,
      date: d,
      amount: Number(amount),
      category: "Part-Time",
    });
    INCOME += Number(amount);
    incomemoneyamount.innerHTML = "Rs." + INCOME;

    BALANCE += Number(amount);
    balancemoneyamount.innerHTML = "Rs." + BALANCE;

    deletebutton.addEventListener("click", () => {
      salarybox.style.display = "none";
      INCOME -= deleteValue;
      incomemoneyamount.innerHTML = "Rs." + INCOME;

      BALANCE -= deleteValue;
      balancemoneyamount.innerHTML = "Rs." + BALANCE;
    })
  } else if (input == "Rental") {
    let salarybox = document.createElement("div");
    salarybox.classList.add("salarybox");
    incomerecords.appendChild(salarybox);

    let salarydate = document.createElement("p");
    salarydate.classList.add("salarydate");
    salarydate.innerHTML = `${arr1[month]} ${dat} /${year}`;
    salarybox.appendChild(salarydate);

    let salarydiv = document.createElement("div");
    salarydiv.classList.add("salarydiv");
    salarybox.appendChild(salarydiv);

    let salarymoneyicon = document.createElement("i");
    salarymoneyicon.classList.add("ri-home-5-line");
    salarymoneyicon.classList.add("salarymoneyicon");
    salarydiv.appendChild(salarymoneyicon);

    let salarymoneyname = document.createElement("p");
    salarymoneyname.classList.add("salarymoneyname");
    salarymoneyname.innerHTML = "Rental";
    salarydiv.appendChild(salarymoneyname);

    let salaryamount = document.createElement("p");
    salaryamount.innerHTML = "Rs. " + amount;
    salaryamount.classList.add("salaryamount");
    salaryamount.style.marginLeft = "18vw";
    // salaryamount.style.marginLeft = "13.8vw";
    salarydiv.appendChild(salaryamount);

    let salarynote = document.createElement("p");
    salarynote.innerHTML = note;
    salarynote.classList.add("salarynote");
    salarybox.appendChild(salarynote);
    INCOME += Number(amount);
    incomemoneyamount.innerHTML = "Rs." + INCOME;

    BALANCE += Number(amount);
    balancemoneyamount.innerHTML = "Rs." + BALANCE;

    let deletebutton =document.createElement("button");
    deletebutton.classList.add("ri-delete-bin-6-line");
    deletebutton.classList.add("deletebutton");
    salarybox.appendChild(deletebutton);

    let deleteValue = Number(deletebutton.parentElement.children[1].lastElementChild.innerHTML.substring(4));
    TransactionArray.push({tag:note,
      date: d,
      amount: Number(amount),
      category: "Rental",
    });
    deletebutton.addEventListener("click", () => {
      salarybox.style.display = "none";
      INCOME -= deleteValue;
      incomemoneyamount.innerHTML = "Rs." + INCOME;

      BALANCE -= deleteValue;
      balancemoneyamount.innerHTML = "Rs." + BALANCE;
    })
  } else if (input == "Bonus") {
    let salarybox = document.createElement("div");
    salarybox.classList.add("salarybox");
    incomerecords.appendChild(salarybox);

    let salarydate = document.createElement("p");
    salarydate.classList.add("salarydate");
    salarydate.innerHTML = `${arr1[month]} ${dat} /${year}`;
    salarybox.appendChild(salarydate);

    let salarydiv = document.createElement("div");
    salarydiv.classList.add("salarydiv");
    salarybox.appendChild(salarydiv);

    let salarymoneyicon = document.createElement("i");
    salarymoneyicon.classList.add("ri-gift-line");
    salarymoneyicon.classList.add("salarymoneyicon");
    salarydiv.appendChild(salarymoneyicon);

    let salarymoneyname = document.createElement("p");
    salarymoneyname.classList.add("salarymoneyname");
    salarymoneyname.innerHTML = "Bonus";
    salarydiv.appendChild(salarymoneyname);

    let salaryamount = document.createElement("p");
    salaryamount.innerHTML = "Rs. " + amount;
    salaryamount.classList.add("salaryamount");
    salaryamount.style.marginLeft = "18.2vw";
    // salaryamount.style.marginLeft = "13.8vw";
    salarydiv.appendChild(salaryamount);

    let salarynote = document.createElement("p");
    salarynote.innerHTML = note;
    salarynote.classList.add("salarynote");
    salarybox.appendChild(salarynote);
    INCOME += Number(amount);
    incomemoneyamount.innerHTML = "Rs." + INCOME;

    BALANCE += Number(amount);
    balancemoneyamount.innerHTML = "Rs." + BALANCE;

    let deletebutton =document.createElement("button");
    deletebutton.classList.add("ri-delete-bin-6-line");
    deletebutton.classList.add("deletebutton");
    salarybox.appendChild(deletebutton);

    let deleteValue = Number(deletebutton.parentElement.children[1].lastElementChild.innerHTML.substring(4));
    TransactionArray.push({tag:note,
      date: d,
      amount: Number(amount),
      category: "Bonus",
    });
    deletebutton.addEventListener("click", () => {
      salarybox.style.display = "none";
      INCOME -= deleteValue;
      incomemoneyamount.innerHTML = "Rs." + INCOME;

      BALANCE -= deleteValue;
      balancemoneyamount.innerHTML = "Rs." + BALANCE;
    })
  } else if (input == "Others") {
    let salarybox = document.createElement("div");
    salarybox.classList.add("salarybox");
    incomerecords.appendChild(salarybox);

    let salarydate = document.createElement("p");
    salarydate.classList.add("salarydate");
    salarydate.innerHTML = `${arr1[month]} ${dat} /${year}`;
    salarybox.appendChild(salarydate);

    let salarydiv = document.createElement("div");
    salarydiv.classList.add("salarydiv");
    salarybox.appendChild(salarydiv);

    let salarymoneyicon = document.createElement("i");
    salarymoneyicon.classList.add("ri-hand-coin-line");
    salarymoneyicon.classList.add("salarymoneyicon");
    salarydiv.appendChild(salarymoneyicon);

    let salarymoneyname = document.createElement("p");
    salarymoneyname.classList.add("salarymoneyname");
    salarymoneyname.innerHTML = "Others";
    salarydiv.appendChild(salarymoneyname);

    let salaryamount = document.createElement("p");
    salaryamount.innerHTML = "Rs. " + amount;
    salaryamount.classList.add("salaryamount");
    salaryamount.style.marginLeft = "18.1vw";
    // salaryamount.style.marginLeft = "13.8vw";
    salarydiv.appendChild(salaryamount);

    let salarynote = document.createElement("p");
    salarynote.innerHTML = note;
    salarynote.innerHTML = note;
    salarynote.classList.add("salarynote");
    salarybox.appendChild(salarynote);

    let deletebutton =document.createElement("button");
    deletebutton.classList.add("ri-delete-bin-6-line");
    deletebutton.classList.add("deletebutton");
    salarybox.appendChild(deletebutton);

    let deleteValue = Number(deletebutton.parentElement.children[1].lastElementChild.innerHTML.substring(4));
    TransactionArray.push({tag:note,
      date: d,
      amount: Number(amount),
      category: "Others",
    });
    INCOME += Number(amount);
    incomemoneyamount.innerHTML = "Rs." + INCOME;

    BALANCE += Number(amount);
    balancemoneyamount.innerHTML = "Rs." + BALANCE;

    deletebutton.addEventListener("click", () => {
      salarybox.style.display = "none";
      INCOME -= deleteValue;
      incomemoneyamount.innerHTML = "Rs." + INCOME;

      BALANCE -= deleteValue;
      balancemoneyamount.innerHTML = "Rs." + BALANCE;
    })
  } else {
    console.log("nothing");
  }

  console.log(INCOME);
});

enterbtn1.addEventListener("click", (e) => {
  e.preventDefault();
  add.style.display = "block";
  addmainpage.style.display = "none";
  data.style.display = "flex";
  moneyrecordsdata.style.display = "flex";

  number = 1;

  let note1 = noteinput1.value;
  let date1 = dateinput1.value;
  let amount1 = amountinput1.value;

  let d = new Date(date1);
  let dat = d.getDate();
  let year = d.getFullYear();
  let month = d.getMonth();
  let arr1 = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  console.log(note1);
  console.log(date1);
  console.log(amount1);

  noteinput1.value = "";
  amountinput1.value = "";
  dateinput1.value = "";

  if (input == "shopping") {
    let salarybox = document.createElement("div");
    salarybox.classList.add("salarybox");
    salarybox.style.border = "2px solid red";
    salarybox.style.backgroundColor = "#FFD1D7";
    salarybox.style.marginLeft = "1vw";
    expenserecords.appendChild(salarybox);

    let salarydate = document.createElement("p");
    salarydate.classList.add("salarydate");
    salarydate.innerHTML = `${arr1[month]} ${dat} /${year}`;
    salarybox.appendChild(salarydate);

    let salarydiv = document.createElement("div");
    salarydiv.classList.add("salarydiv");
    salarybox.appendChild(salarydiv);

    let salarymoneyicon = document.createElement("i");
    salarymoneyicon.classList.add("ri-shopping-cart-2-line");
    salarymoneyicon.classList.add("salarymoneyicon");
    salarymoneyicon.style.backgroundColor = "red";
    salarydiv.appendChild(salarymoneyicon);

    let salarymoneyname = document.createElement("p");
    salarymoneyname.classList.add("salarymoneyname");
    salarymoneyname.innerHTML = "Shopping";
    salarydiv.appendChild(salarymoneyname);

    let salaryamount = document.createElement("p");
    salaryamount.innerHTML = "Rs. " + amount1;
    salaryamount.classList.add("salaryamount");
    salaryamount.style.marginLeft = "16vw";
    salarydiv.appendChild(salaryamount);

    let salarynote = document.createElement("p");
    salarynote.innerHTML = note1;
    salarynote.classList.add("salarynote");
    salarybox.appendChild(salarynote);

    let deletebutton =document.createElement("button");
    deletebutton.classList.add("ri-delete-bin-6-line");
    deletebutton.classList.add("deletebutton");
    salarybox.appendChild(deletebutton);

    let deleteValue = Number(deletebutton.parentElement.children[1].lastElementChild.innerHTML.substring(4));

    TransactionArray.push({tag:note1,
      date: d,
      amount: Number(amount1),
      category: "Shopping",
    });


    expenseChartArray[0] += Number(amount1);

    document.querySelector(".shoppingbaramount").innerHTML = "Rs. " + expenseChartArray[0];
    EXPENSE += Number(amount1);
    expensemoneyamount.innerHTML = "Rs." + EXPENSE;

    BALANCE -= Number(amount1);
    balancemoneyamount.innerHTML = "Rs." + BALANCE;

    deletebutton.addEventListener("click", () => {
      salarybox.style.display = "none";
      EXPENSE -= deleteValue;
      expensemoneyamount.innerHTML = "Rs." + EXPENSE;

      BALANCE += deleteValue;
      balancemoneyamount.innerHTML = "Rs." + BALANCE;
      document.querySelector(".shoppingbaramount").innerHTML = "Rs. " + Number(expenseChartArray[0] - deleteValue);
      
      expenseChartArray[0] -= deleteValue;
      console.log(expenseChartArray[0]);
    })
  } else if (input == "food") {
    let salarybox = document.createElement("div");
    salarybox.classList.add("salarybox");
    salarybox.style.border = "2px solid red";
    salarybox.style.backgroundColor = "#FFD1D7";
    salarybox.style.marginLeft = "1vw";
    expenserecords.appendChild(salarybox);

    let salarydate = document.createElement("p");
    salarydate.classList.add("salarydate");
    salarydate.innerHTML = `${arr1[month]} ${dat} /${year}`;
    salarybox.appendChild(salarydate);

    let salarydiv = document.createElement("div");
    salarydiv.classList.add("salarydiv");
    salarybox.appendChild(salarydiv);

    let salarymoneyicon = document.createElement("i");
    salarymoneyicon.classList.add("ri-restaurant-line");
    salarymoneyicon.classList.add("salarymoneyicon");
    salarymoneyicon.style.backgroundColor = "red";
    salarydiv.appendChild(salarymoneyicon);

    let salarymoneyname = document.createElement("p");
    salarymoneyname.classList.add("salarymoneyname");
    salarymoneyname.innerHTML = "Food";
    salarydiv.appendChild(salarymoneyname);

    let salaryamount = document.createElement("p");
    salaryamount.innerHTML = "Rs. " + amount1;
    salaryamount.classList.add("salaryamount");
    salaryamount.style.marginLeft = "18.7vw";
    salarydiv.appendChild(salaryamount);

    let salarynote = document.createElement("p");
    salarynote.innerHTML = note1;
    salarynote.classList.add("salarynote");
    salarybox.appendChild(salarynote);
    
    let deletebutton =document.createElement("button");
    deletebutton.classList.add("ri-delete-bin-6-line");
    deletebutton.classList.add("deletebutton");
    salarybox.appendChild(deletebutton);

    let deleteValue = Number(deletebutton.parentElement.children[1].lastElementChild.innerHTML.substring(4));
    TransactionArray.push({tag:note1,
      date: d,
      amount: Number(amount1),
      category: "Food",
    });
    expenseChartArray[1] += Number(amount1);
    document.querySelector(".foodbaramount").innerHTML = "Rs. " + expenseChartArray[1];
    EXPENSE += Number(amount1);
    expensemoneyamount.innerHTML = "Rs." + EXPENSE;
    
    BALANCE -= Number(amount1);
    balancemoneyamount.innerHTML = "Rs." + BALANCE;
    
    deletebutton.addEventListener("click", () => {
      salarybox.style.display = "none";
      EXPENSE -= deleteValue;
      expensemoneyamount.innerHTML = "Rs." + EXPENSE;
      expenseChartArray[1] -= deleteValue;
      document.querySelector(".foodbaramount").innerHTML = "Rs. " + Number(expenseChartArray[1] - deleteValue);
      
      BALANCE += deleteValue;
      balancemoneyamount.innerHTML = "Rs." + BALANCE;
    })
  } else if (input == "entertainment") {
    let salarybox = document.createElement("div");
    salarybox.classList.add("salarybox");
    salarybox.style.border = "2px solid red";
    salarybox.style.backgroundColor = "#FFD1D7";
    salarybox.style.marginLeft = "1vw";
    expenserecords.appendChild(salarybox);

    let salarydate = document.createElement("p");
    salarydate.classList.add("salarydate");
    salarydate.innerHTML = `${arr1[month]} ${dat} /${year}`;
    salarybox.appendChild(salarydate);

    let salarydiv = document.createElement("div");
    salarydiv.classList.add("salarydiv");
    salarybox.appendChild(salarydiv);

    let salarymoneyicon = document.createElement("i");
    salarymoneyicon.classList.add("ri-gamepad-line");
    salarymoneyicon.classList.add("salarymoneyicon");
    salarymoneyicon.style.backgroundColor = "red";
    salarydiv.appendChild(salarymoneyicon);

    let salarymoneyname = document.createElement("p");
    salarymoneyname.classList.add("salarymoneyname");
    salarymoneyname.innerHTML = "Entertainment";
    salarydiv.appendChild(salarymoneyname);

    let salaryamount = document.createElement("p");
    salaryamount.innerHTML = "Rs. " + amount1;
    salaryamount.classList.add("salaryamount");
    salaryamount.style.marginLeft = "12.5vw";
    salarydiv.appendChild(salaryamount);

    let salarynote = document.createElement("p");
    salarynote.innerHTML = note1;
    salarynote.classList.add("salarynote");
    salarybox.appendChild(salarynote);

    let deletebutton =document.createElement("button");
    deletebutton.classList.add("ri-delete-bin-6-line");
    deletebutton.classList.add("deletebutton");
    salarybox.appendChild(deletebutton);

    let deleteValue = Number(deletebutton.parentElement.children[1].lastElementChild.innerHTML.substring(4));
    TransactionArray.push({tag:note1,
      date: d,
      amount: Number(amount1),
      category: "Entertainment",
    });
    expenseChartArray[2] += Number(amount1);
    document.querySelector(".entertainmentbaramount").innerHTML = "Rs. " + expenseChartArray[2];
    EXPENSE += Number(amount1);
    expensemoneyamount.innerHTML = "Rs." + EXPENSE;
    
    BALANCE -= Number(amount1);
    balancemoneyamount.innerHTML = "Rs." + BALANCE;
    
    deletebutton.addEventListener("click", () => {
      salarybox.style.display = "none";
      EXPENSE -= deleteValue;
      expensemoneyamount.innerHTML = "Rs." + EXPENSE;
      expenseChartArray[2] -= deleteValue;
      document.querySelector(".entertainmentbaramount").innerHTML = "Rs. " + Number(expenseChartArray[2] - deleteValue);
      
      BALANCE += deleteValue;
      balancemoneyamount.innerHTML = "Rs." + BALANCE;
    })
  } else if (input == "home") {
    let salarybox = document.createElement("div");
    salarybox.classList.add("salarybox");
    salarybox.style.border = "2px solid red";
    salarybox.style.backgroundColor = "#FFD1D7";
    salarybox.style.marginLeft = "1vw";
    expenserecords.appendChild(salarybox);

    let salarydate = document.createElement("p");
    salarydate.classList.add("salarydate");
    salarydate.innerHTML = `${arr1[month]} ${dat} /${year}`;
    salarybox.appendChild(salarydate);

    let salarydiv = document.createElement("div");
    salarydiv.classList.add("salarydiv");
    salarybox.appendChild(salarydiv);

    let salarymoneyicon = document.createElement("i");
    salarymoneyicon.classList.add("ri-home-line");
    salarymoneyicon.classList.add("salarymoneyicon");
    salarymoneyicon.style.backgroundColor = "red";
    salarydiv.appendChild(salarymoneyicon);

    let salarymoneyname = document.createElement("p");
    salarymoneyname.classList.add("salarymoneyname");
    salarymoneyname.innerHTML = "Home";
    salarydiv.appendChild(salarymoneyname);

    let salaryamount = document.createElement("p");
    salaryamount.innerHTML = "Rs. " + amount1;
    salaryamount.classList.add("salaryamount");
    salaryamount.style.marginLeft = "18.05vw";
    salarydiv.appendChild(salaryamount);

    let salarynote = document.createElement("p");
    salarynote.innerHTML = note1;
    salarynote.classList.add("salarynote");
    salarybox.appendChild(salarynote);

    let deletebutton =document.createElement("button");
    deletebutton.classList.add("ri-delete-bin-6-line");
    deletebutton.classList.add("deletebutton");
    salarybox.appendChild(deletebutton);
    
    let deleteValue = Number(deletebutton.parentElement.children[1].lastElementChild.innerHTML.substring(4));
    TransactionArray.push({tag:note1,
      date: d,
      amount: Number(amount1),
      category: "Home",
    });
    expenseChartArray[3] += Number(amount1);
    document.querySelector(".homebaramount").innerHTML = "Rs. " + expenseChartArray[3];
    EXPENSE += Number(amount1);
    expensemoneyamount.innerHTML = "Rs." + EXPENSE;

    BALANCE -= Number(amount1);
    balancemoneyamount.innerHTML = "Rs." + BALANCE;
    
    deletebutton.addEventListener("click", () => {
      salarybox.style.display = "none";
      EXPENSE -= deleteValue;
      expensemoneyamount.innerHTML = "Rs." + EXPENSE;
      expenseChartArray[3] -= deleteValue;
      document.querySelector(".homebaramount").innerHTML = "Rs. " + Number(expenseChartArray[3] - deleteValue);
      
      BALANCE += deleteValue;
      balancemoneyamount.innerHTML = "Rs." + BALANCE;
    })
  } else if (input == "education") {
    let salarybox = document.createElement("div");
    salarybox.classList.add("salarybox");
    salarybox.style.border = "2px solid red";
    salarybox.style.backgroundColor = "#FFD1D7";
    salarybox.style.marginLeft = "1vw";
    expenserecords.appendChild(salarybox);

    let salarydate = document.createElement("p");
    salarydate.classList.add("salarydate");
    salarydate.innerHTML = `${arr1[month]} ${dat} /${year}`;
    salarybox.appendChild(salarydate);

    let salarydiv = document.createElement("div");
    salarydiv.classList.add("salarydiv");
    salarybox.appendChild(salarydiv);

    let salarymoneyicon = document.createElement("i");
    salarymoneyicon.classList.add("ri-git-repository-line");
    salarymoneyicon.classList.add("salarymoneyicon");
    salarymoneyicon.style.backgroundColor = "red";
    salarydiv.appendChild(salarymoneyicon);

    let salarymoneyname = document.createElement("p");
    salarymoneyname.classList.add("salarymoneyname");
    salarymoneyname.innerHTML = "Education";
    salarydiv.appendChild(salarymoneyname);

    let salaryamount = document.createElement("p");
    salaryamount.innerHTML = "Rs. " + amount1;
    salaryamount.classList.add("salaryamount");
    salaryamount.style.marginLeft = "15.7vw";
    salarydiv.appendChild(salaryamount);

    let salarynote = document.createElement("p");
    salarynote.innerHTML = note1;
    salarynote.classList.add("salarynote");
    salarybox.appendChild(salarynote);

    let deletebutton =document.createElement("button");
    deletebutton.classList.add("ri-delete-bin-6-line");
    deletebutton.classList.add("deletebutton");
    salarybox.appendChild(deletebutton);

    let deleteValue = Number(deletebutton.parentElement.children[1].lastElementChild.innerHTML.substring(4));
    TransactionArray.push({tag:note1,
      date: d,
      amount: Number(amount1),
      category: "Education",

      
    });
    expenseChartArray[4] += Number(amount1);
    document.querySelector(".educationbaramount").innerHTML = "Rs. " + expenseChartArray[4];
    EXPENSE += Number(amount1);
    expensemoneyamount.innerHTML = "Rs." + EXPENSE;

    BALANCE -= Number(amount1);
    balancemoneyamount.innerHTML = "Rs." + BALANCE;

    deletebutton.addEventListener("click", () => {
      salarybox.style.display = "none";
      EXPENSE -= deleteValue;
      expensemoneyamount.innerHTML = "Rs." + EXPENSE;
      expenseChartArray[4] -= deleteValue;
      document.querySelector(".educationbaramount").innerHTML = "Rs. " + Number(expenseChartArray[4] - deleteValue);
      
      BALANCE += deleteValue;
      balancemoneyamount.innerHTML = "Rs." + BALANCE;
    })
  } else if (input == "sports") {
    let salarybox = document.createElement("div");
    salarybox.classList.add("salarybox");
    salarybox.style.border = "2px solid red";
    salarybox.style.backgroundColor = "#FFD1D7";
    salarybox.style.marginLeft = "1vw";
    expenserecords.appendChild(salarybox);

    let salarydate = document.createElement("p");
    salarydate.classList.add("salarydate");
    salarydate.innerHTML = `${arr1[month]} ${dat} /${year}`;
    salarybox.appendChild(salarydate);

    let salarydiv = document.createElement("div");
    salarydiv.classList.add("salarydiv");
    salarybox.appendChild(salarydiv);

    let salarymoneyicon = document.createElement("i");
    salarymoneyicon.classList.add("ri-basketball-line");
    salarymoneyicon.classList.add("salarymoneyicon");
    salarymoneyicon.style.backgroundColor = "red";
    salarydiv.appendChild(salarymoneyicon);

    let salarymoneyname = document.createElement("p");
    salarymoneyname.classList.add("salarymoneyname");
    salarymoneyname.innerHTML = "Sports";
    salarydiv.appendChild(salarymoneyname);

    let salaryamount = document.createElement("p");
    salaryamount.innerHTML = "Rs. " + amount1;
    salaryamount.classList.add("salaryamount");
    salaryamount.style.marginLeft = "17.65vw";
    salarydiv.appendChild(salaryamount);

    let salarynote = document.createElement("p");
    salarynote.innerHTML = note1;
    salarynote.classList.add("salarynote");
    salarybox.appendChild(salarynote);

    let deletebutton =document.createElement("button");
    deletebutton.classList.add("ri-delete-bin-6-line");
    deletebutton.classList.add("deletebutton");
    salarybox.appendChild(deletebutton);
    
    let deleteValue = Number(deletebutton.parentElement.children[1].lastElementChild.innerHTML.substring(4));
    TransactionArray.push({tag:note1,
      date: d,
      amount: Number(amount1),
      category: "Sports",
    });
    expenseChartArray[5] += Number(amount1);
    document.querySelector(".sportsbaramount").innerHTML = "Rs. " + expenseChartArray[5];
    EXPENSE += Number(amount1);
    expensemoneyamount.innerHTML = "Rs." + EXPENSE;

    BALANCE -= Number(amount1);
    balancemoneyamount.innerHTML = "Rs." + BALANCE;
    
    deletebutton.addEventListener("click", () => {
      salarybox.style.display = "none";
      EXPENSE -= deleteValue;
      expensemoneyamount.innerHTML = "Rs." + EXPENSE;
      expenseChartArray[5] -= deleteValue;
      document.querySelector(".sportsbaramount").innerHTML = "Rs. " + Number(expenseChartArray[5] - deleteValue);
      
      BALANCE += deleteValue;
      balancemoneyamount.innerHTML = "Rs." + BALANCE;
    })
  } else if (input == "transportation") {
    let salarybox = document.createElement("div");
    salarybox.classList.add("salarybox");
    salarybox.style.border = "2px solid red";
    salarybox.style.backgroundColor = "#FFD1D7";
    salarybox.style.marginLeft = "1vw";
    expenserecords.appendChild(salarybox);

    let salarydate = document.createElement("p");
    salarydate.classList.add("salarydate");
    salarydate.innerHTML = `${arr1[month]} ${dat} /${year}`;
    salarybox.appendChild(salarydate);

    let salarydiv = document.createElement("div");
    salarydiv.classList.add("salarydiv");
    salarybox.appendChild(salarydiv);

    let salarymoneyicon = document.createElement("i");
    salarymoneyicon.classList.add("ri-bus-fill");
    salarymoneyicon.classList.add("salarymoneyicon");
    salarymoneyicon.style.backgroundColor = "red";
    salarydiv.appendChild(salarymoneyicon);

    let salarymoneyname = document.createElement("p");
    salarymoneyname.classList.add("salarymoneyname");
    salarymoneyname.innerHTML = "Transportation";
    salarydiv.appendChild(salarymoneyname);
    
    let salaryamount = document.createElement("p");
    salaryamount.innerHTML = "Rs. " + amount1;
    salaryamount.classList.add("salaryamount");
    salaryamount.style.marginLeft = "12vw";
    salarydiv.appendChild(salaryamount);

    let salarynote = document.createElement("p");
    salarynote.innerHTML = note1;
    salarynote.classList.add("salarynote");
    salarybox.appendChild(salarynote);
    
    let deletebutton =document.createElement("button");
    deletebutton.classList.add("ri-delete-bin-6-line");
    deletebutton.classList.add("deletebutton");
    salarybox.appendChild(deletebutton);

    let deleteValue = Number(deletebutton.parentElement.children[1].lastElementChild.innerHTML.substring(4));
    
    TransactionArray.push({tag:note1,
      date: d,
      amount: Number(amount1),
      category: "Transportation",
    });
    expenseChartArray[6] += Number(amount1);
    document.querySelector(".transportationbaramount").innerHTML = "Rs. " + expenseChartArray[6];
    EXPENSE += Number(amount1);
    expensemoneyamount.innerHTML = "Rs." + EXPENSE;
    
    BALANCE -= Number(amount1);
    balancemoneyamount.innerHTML = "Rs." + BALANCE;
    
    deletebutton.addEventListener("click", () => {
      salarybox.style.display = "none";
      EXPENSE -= deleteValue;
      expensemoneyamount.innerHTML = "Rs." + EXPENSE;
      expenseChartArray[6] -= deleteValue;
      document.querySelector(".transportationbaramount").innerHTML = "Rs. " + Number(expenseChartArray[6] - deleteValue);
      
      BALANCE += deleteValue;
      balancemoneyamount.innerHTML = "Rs." + BALANCE;
    })
  } else if (input == "health") {
    let salarybox = document.createElement("div");
    salarybox.classList.add("salarybox");
    salarybox.style.border = "2px solid red";
    salarybox.style.backgroundColor = "#FFD1D7";
    salarybox.style.marginLeft = "1vw";
    expenserecords.appendChild(salarybox);

    let salarydate = document.createElement("p");
    salarydate.classList.add("salarydate");
    salarydate.innerHTML = `${arr1[month]} ${dat} /${year}`;
    salarybox.appendChild(salarydate);

    let salarydiv = document.createElement("div");
    salarydiv.classList.add("salarydiv");
    salarybox.appendChild(salarydiv);

    let salarymoneyicon = document.createElement("i");
    salarymoneyicon.classList.add("ri-first-aid-kit-line");
    salarymoneyicon.classList.add("salarymoneyicon");
    salarymoneyicon.style.backgroundColor = "red";
    salarydiv.appendChild(salarymoneyicon);

    let salarymoneyname = document.createElement("p");
    salarymoneyname.classList.add("salarymoneyname");
    salarymoneyname.innerHTML = "Health";
    salarydiv.appendChild(salarymoneyname);
    
    let salaryamount = document.createElement("p");
    salaryamount.innerHTML = "Rs. " + amount1;
    salaryamount.classList.add("salaryamount");
    salaryamount.style.marginLeft = "17.8vw";
    salarydiv.appendChild(salaryamount);

    let salarynote = document.createElement("p");
    salarynote.innerHTML = note1;
    salarynote.classList.add("salarynote");
    salarybox.appendChild(salarynote);

    let deletebutton =document.createElement("button");
    deletebutton.classList.add("ri-delete-bin-6-line");
    deletebutton.classList.add("deletebutton");
    salarybox.appendChild(deletebutton);

    let deleteValue = Number(deletebutton.parentElement.children[1].lastElementChild.innerHTML.substring(4));

    TransactionArray.push({tag:note1,
      date: d,
      amount: Number(amount1),
      category: "Health",
    });
    expenseChartArray[7] += Number(amount1);
    document.querySelector(".healthbaramount").innerHTML = "Rs. " + expenseChartArray[7];
    EXPENSE += Number(amount1);
    expensemoneyamount.innerHTML = "Rs." + EXPENSE;

    BALANCE -= Number(amount1);
    balancemoneyamount.innerHTML = "Rs." + BALANCE;
    
    deletebutton.addEventListener("click", () => {
      salarybox.style.display = "none";
      EXPENSE -= deleteValue;
      expensemoneyamount.innerHTML = "Rs." + EXPENSE;
      expenseChartArray[7] -= deleteValue;
      document.querySelector(".healthbaramount").innerHTML = "Rs. " + Number(expenseChartArray[7] - deleteValue);
      
      BALANCE += deleteValue;
      balancemoneyamount.innerHTML = "Rs." + BALANCE;
    })
  } else if (input == "phone") {
    let salarybox = document.createElement("div");
    salarybox.classList.add("salarybox");
    salarybox.style.border = "2px solid red";
    salarybox.style.backgroundColor = "#FFD1D7";
    salarybox.style.marginLeft = "1vw";
    expenserecords.appendChild(salarybox);

    let salarydate = document.createElement("p");
    salarydate.classList.add("salarydate");
    salarydate.innerHTML = `${arr1[month]} ${dat} /${year}`;
    salarybox.appendChild(salarydate);

    let salarydiv = document.createElement("div");
    salarydiv.classList.add("salarydiv");
    salarybox.appendChild(salarydiv);

    let salarymoneyicon = document.createElement("i");
    salarymoneyicon.classList.add("ri-smartphone-line");
    salarymoneyicon.classList.add("salarymoneyicon");
    salarymoneyicon.style.backgroundColor = "red";
    salarydiv.appendChild(salarymoneyicon);

    let salarymoneyname = document.createElement("p");
    salarymoneyname.classList.add("salarymoneyname");
    salarymoneyname.innerHTML = "Phone";
    salarydiv.appendChild(salarymoneyname);

    let salaryamount = document.createElement("p");
    salaryamount.innerHTML = "Rs. " + amount1;
    salaryamount.classList.add("salaryamount");
    salaryamount.style.marginLeft = "18vw";
    salarydiv.appendChild(salaryamount);

    let salarynote = document.createElement("p");
    salarynote.innerHTML = note1;
    salarynote.classList.add("salarynote");
    salarybox.appendChild(salarynote);

    let deletebutton =document.createElement("button");
    deletebutton.classList.add("ri-delete-bin-6-line");
    deletebutton.classList.add("deletebutton");
    salarybox.appendChild(deletebutton);

    let deleteValue = Number(deletebutton.parentElement.children[1].lastElementChild.innerHTML.substring(4));

    TransactionArray.push({tag:note1,
      date: d,
      amount: Number(amount1),
      category: "Phone",
    });
    expenseChartArray[8] += Number(amount1);
    document.querySelector(".phonebaramount").innerHTML = "Rs. " + expenseChartArray[8];
    EXPENSE += Number(amount1);
    expensemoneyamount.innerHTML = "Rs." + EXPENSE;
    
    BALANCE -= Number(amount1);
    balancemoneyamount.innerHTML = "Rs." + BALANCE;

    deletebutton.addEventListener("click", () => {
      salarybox.style.display = "none";
      EXPENSE -= deleteValue;
      expensemoneyamount.innerHTML = "Rs." + EXPENSE;
      expenseChartArray[7] -= deleteValue;
      document.querySelector(".phonebaramount").innerHTML = "Rs. " + Number(expenseChartArray[8] - deleteValue);

      BALANCE += deleteValue;
      balancemoneyamount.innerHTML = "Rs." + BALANCE;
    })
  }
  console.log(TransactionArray);
  console.log(expenseChartArray);
});

let analysisPage_1 = document.querySelector(".analysisPage1");
let analysisPage_2 = document.querySelector(".analysisPage2");
let analysisbars = document.querySelector(".analysisbars");

Records.addEventListener("click", () => {
  data.style.display = "flex";
  add.style.display = "block";
  analysisPage_1.style.display = "none";
  budgetspage.style.display = "none";
  analysisPage_2.style.display = "none";

  if (number == 0) {
    moneyRecords.style.display = "flex";
    moneyrecordsdata.style.display = "none";
  } else if (number == 1) {
    moneyRecords.style.display = "none";
    moneyrecordsdata.style.display = "flex";
  }
});

Analysis.addEventListener("click", () => {
  data.style.display = "none";
  moneyRecords.style.display = "none";
  moneyrecordsdata.style.display = "none";
  add.style.display = "none";
  addmainpage.style.display = "none";
  expensepage.style.display = "none";
  budgetspage.style.display = "none";

  if (number == 0){
    analysisPage_2.style.display = "flex";
    analysisPage_1.style.display = "none";
  }else if (number == 1){
    analysisPage_1.style.display = "flex";
    analysisPage_2.style.display = "none";
    
  } 
});
let budgetspage = document.querySelector(".chatpage");
Budgets.addEventListener("click", () => {
  data.style.display = "none";
  moneyRecords.style.display = "none";
  moneyrecordsdata.style.display = "none";
  add.style.display = "none";
  addmainpage.style.display = "none";
  expensepage.style.display = "none";
  analysisPage_2.style.display = "none";
  analysisPage_1.style.display = "none";
  budgetspage.style.display = "block";
});

const ctx = document.getElementById("expenseChart");


const expenseChart = new Chart(ctx, {
  type: "pie",
  data: {
    labels: categories,
    datasets: [
      {
        data: expenseChartArray,
      },
    ],
  },
  options: {
    plugins: {
      legend: {
        labels: {
          font: {
            size: 18,
            weight: "bold",
          },
          boxWidth: 25,
          boxHeight: 25,

          usePointStyle: true,      
          pointStyle: "circle",
        },
      },
    },
  },
});



const chatBox = document.querySelector(".chat-box");
const userInput = document.querySelector(".user-input");
const sendBtn = document.querySelector(".send-btn");

function addMessage(message, className){
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", className);
  msgDiv.innerHTML = marked.parse(message);
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function showTyping(){
  const typingDiv = document.createElement("div");
  typingDiv.classList.add("message", "bot-message");
  typingDiv.textContent = "MoneyBOT is typing..."
  chatBox.appendChild(typingDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
  return typingDiv;
}

async function getBotReplay(userMessage){
  const apikey = "AIzaSyDDqUT2JWbfeGA0K_u8tvW-Ydjgn8hepKM";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apikey}`;

  try{
    const response = await fetch(url, {
      method: "POST",
      headers: {"Content-type": "application/json"},
      body: JSON.stringify({
        contents: [{parts: [{text: userMessage}, {text: JSON.stringify(TransactionArray)}, {text: "the categories, Salary, Investments, part-time, rental, bonus and others are income, and all other categories are of expenses. And, use Rs.(rupees) instead of $(dollars)."}]}]
      })
    })

    const data = await response.json();
    console.log({data});

    if (!response.ok){
      console.log("API Error:", data);
      return data?.error?.message || "Error fetching response."
    }

    return(
      data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't get that."
    )
  }catch (error){

  }
}

sendBtn.onclick = async () => {
  const message = userInput.value.trim();
  if (message === "") return;
  addMessage(message, "user-message");
  userInput.value = "";

  const typingDiv = showTyping();

  const botReplay = await getBotReplay(message);
  typingDiv.remove();
  addMessage(botReplay, "bot-message");
}