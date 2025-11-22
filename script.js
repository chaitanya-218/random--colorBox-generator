let iplTeams = [
    {
      shortName: "CSK",
      fullName: "Chennai Super Kings",
      primaryColor: "Yellow",
      secondaryColor: "Blue",
      captain: "Ruturaj Gaikwad",
      trophies: 5
    },
    {
      shortName: "MI",
      fullName: "Mumbai Indians",
      primaryColor: "Blue",
      secondaryColor: "Gold",
      captain: "Hardik Pandya",
      trophies: 5
    },
    {
      shortName: "KKR",
      fullName: "Kolkata Knight Riders",
      primaryColor: "Purple",
      secondaryColor: "Gold",
      captain: "Shreyas Iyer",
      trophies: 3
    },
    {
      shortName: "SRH",
      fullName: "Sunrisers Hyderabad",
      primaryColor: "Orange",
      secondaryColor: "Black",
      captain: "Pat Cummins",
      trophies: 1
    },
    {
      shortName: "RR",
      fullName: "Rajasthan Royals",
      primaryColor: "Pink",
      secondaryColor: "Blue",
      captain: "Sanju Samson",
      trophies: 1
    },
    {
      shortName: "RCB",
      fullName: "Royal Challengers Bengaluru",
      primaryColor: "Red",
      secondaryColor: "Black",
      captain: "Faf du Plessis",
      trophies: 0
    },
    {
      shortName: "DC",
      fullName: "Delhi Capitals",
      primaryColor: "Blue",
      secondaryColor: "Red",
      captain: "Rishabh Pant",
      trophies: 0
    },
    {
      shortName: "PBKS",
      fullName: "Punjab Kings",
      primaryColor: "Red",
      secondaryColor: "Silver",
      captain: "Shikhar Dhawan",
      trophies: 0
    },
    {
      shortName: "GT",
      fullName: "Gujarat Titans",
      primaryColor: "darkblue",
      secondaryColor: "Gold",
      captain: "Shubman Gill",
      trophies: 1
    },
    {
      shortName: "LSG",
      fullName: "Lucknow Super Giants",
      primaryColor: "darkblue",
      secondaryColor: "Orange",
      captain: "KL Rahul",
      trophies: 0
    }
  ];
  

// let a = iplTeams[Math.floor(Math.random()*iplTeams.length)]
// console.log(a.shortName);

let btn = document.querySelector("button")
let h1 = document.querySelector("h1")
let main = document.querySelector("main")
let box = document.querySelector("#box")
let fullName = document.querySelector("#name")
let captain = document.querySelector("#captain")
let trophies = document.querySelector("#trophies")


btn.addEventListener("click",function(){
    let a = Math.floor(Math.random()*iplTeams.length)
    h1.innerText = iplTeams[a].shortName
    main.style.backgroundColor = iplTeams[a].primaryColor
    box.style.backgroundColor = iplTeams[a].secondaryColor
    fullName.innerHTML= (iplTeams[a].fullName)
    captain.innerHTML= ("Captain: " + iplTeams[a].captain)
    trophies.innerHTML= ("Trophies Won: " + iplTeams[a].trophies)
  });