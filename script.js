let arr = ["Arjun", "Aditi","Atharva", "Ravi", "Priya", "Rahul", "Sneha", "Vikram", "Neha", "Karan", "Anjali", "Siddharth","ankita", "Pooja", "Aarav", "Isha", "Riya", "Mohit", "Tanvi", "Nikhil", "Meera", "Dev","Samruddhi","Chaitanya"]

let a = Math.floor(Math.random()*arr.length)
console.log(arr[a]);

let btn = document.querySelector("button")
let h1 = document.querySelector("h1")


btn.addEventListener("click",function(){
    let a = Math.floor(Math.random()*arr.length)
    console.log(arr[a]);
    h1.innerHTML= arr[a]

})