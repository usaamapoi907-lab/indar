// 1

// let Student={
//     name:"Ali",
//     age:21,
//     major:"computer science",
//     grade:"B+"
// }
// console.log(Student)
// console.log(Student.name)
// console.log(Student.age)
// console.log(Student.major)
// console.log(Student.grade)

// 2

// car={
//     brandName:"Toyota",
//     color:"Blue",
//     model:"Corolla",
//     year:2023
// }
// console.log(car.brandName)
// console.log(car.color)
// console.log(car.model)
// console.log(car.year)

// 3

// let book={
//     title:"The Great Gatsby",
//     author:"F.Scott Fitzgerald",
//     pages:180,
//     genre:"Fiction"
// }
// console.log(book["title"])
// console.log(book["author"])
// console.log(book["pages"])
// console.log(book["genre"])

// 4

// let student={
//     name:"Ali",
//     age:20,
//     major:"Computer science",
//     grade: "B"
// }
// console.log(student.age)
// student.age=21;
// student.grade="A"
// console.log(student.age)
// console.log(student.grade)

// 5

// let customer={
//     name:"Hodan",
//     phone:"0612345678",
//     city:"Mogadishu"
// }
// customer["city"]="Hargeisa"

// 6

// let student={
//     name:"Amina",
//     major:"Data science"
// }
// student.nationality="Somalia";
// student["phoneNumber"]="0615555555";

// 7

// let student={
//     name:"Ahmed",
//     age:22,
//     major:"Information Technology",
//     greet:function(){
//         console.log("Hello, my name is ", + this.name)
//     }
// }
// student.greet()

// 8

// let bankAccount={
//     holderName:"Mohamed",
//     balance:2500,
//     showBalance:function(){
//         console.log(this.holderName)
//         console.log(this.balance)
//     }
// }
// bankAccount.showBalance()

// 9

// let product={
//     name:"Laptop",
//     price:750,
//     quantity:10,
//     calculateTotal:function(){
//         console.log(this.price)
//         console.log(this.quantity)
//     }
// }
// product.calculateTotal()

// 10

// let employee={
//     name:"fatima",
//     position:"Dev",
//     department:"IT",
//     salary:900
// }
// for(let key in employee){
//     console.log(key+ ":"+employee[key])
// }

// 11

// let student={
//     name:"Hassan",
//     age: 21,
//     major:"Computer science",
//     grade: "A"
// }
// Object.keys(student).forEach(function(key){
//     console.log(key+ ":"+student[key])
// })

// 12

// let student={
//     name:"Maryam",
//     age:20,
//     major:"Data science",
//     grade: "B"
// }
// Object.values(student).forEach(function(value){
//     console.log(value)
// })

// 13

// let product={
//     name:"Phone",
//     price:350,
//     category:"Electronics",
//     stock:20
// }
// Object.entries(product).forEach(function([key , value]){
//     console.log(key+ ":"+value)
// })

// 14

// let student={
//     name:"Ahmed",
//     age:21,
//     major:"Cs",
//     courses:["JavaScript","python","SQL",]
// }
// for(key in student){
//     console.log(key+ ":"+student[key])
// }

// 15

// let employee={
//     name:"Hodan ",
//     position:"Data Analysis",
//     skils:["Python","SQL","Excel","PowerBI"]
// }
// for(key in employee){
//     console.log(key+ ":"+employee[key])
// }

// 16

// let restaurant={
//     name:"Hodan Restaurant",
//     location:"Mogadishu",
//     menu:["Rice","Pasta","chicken","fish"]
// }
// console.log(restaurant.name)
// console.log(restaurant.menu[0])
// console.log(restaurant.menu[3])

// 17

// let student={
//     name:"Amina",
//     courses:["Statistics","python","Machine learning","Database"]
// }
// student.courses.push("NPL")
// student.courses[3]="SQL"
// console.log(student.courses)

// 18

// let student={
//     name:"Abdullah",
//     address:{
//         city: "Mogadishu",
//         district:"Hodan",
//         street:"Maka al-mukarama"
//     }
// }
// console.log(student.name)
// console.log(student.address.city)

// 19

// let customer={
//     name:"Khadra",
//     accountInfo:{
//         accountNumber:"ACC5001",
//         accountType:"Saving",
//         balance:3200
//     }
// }
// console.log(customer.name)
// console.log(customer.accountInfo.balance)

// 20

// let employee={
//     name:"Hassan",
//     position:"IT manager",
//     contact:{
//         phone:"0611122334",
//         email:"hassan@gmail.com"
//     }
// }
// employee.contact.phone=["0610000000"]
// console.log(employee)

// 21

// let student={
//     name:"Mohamed",
//     stdId:"S001",
//     courses:["JavaScript","Database","Networking"],
//     address:{
//         city:"Mogadishu",
//         distic:"Wadajir"
//     }
// }
// console.log(student.name)
// console.log(student.courses[1])
// console.log(student.address.city)

// 22

// let product={
//     name:"Laptop",
//     price:900,
//     features:["8GB RAM","256GB SSD","Core i5"],
//     supplier:{
//         name:"SomTech",
//         country:"Somalia"      
//     }
// }
// console.log(product.name)
// console.log(product.features)
// console.log(product.supplier.name)

// 23

// function student(name, age , major){
//     this.name=name
//     this.age=age
//     this.major=major
// }
// let student1=new student("Ali",20,"Computer science")
// let student2=new student("Amina",22,"Data science")
// console.log(student1)
// console.log(student2)

// 24

// class car{
//     constructor(brand, year){
//         this.brand=brand;
//         this.year=year;
//     }
//     showInfo(){
//         console.log(`Brand: ${this.brand}`)
//         console.log(`Year: ${this.year}`)
//     }
// }
// let car1=new car("Toyota",2022)
// let car2=new car("BMW",2024)

// car1.showInfo()
// car2.showInfo()

// 25

// let UniversityStudent={
//     "name":"Abdullah",
//     "age":"20",
//     "major":"Computer science",
//     "course":["JavaScript","Python","SQL"]
// }
// let student= JSON.parse(UniversityStudent);
// console.log(student.name);
// console.log(student.courses);
// student.university="Jamhuriya University";
// let updateJSON=JSON.stringify(student);
// console.log(updateJSON)