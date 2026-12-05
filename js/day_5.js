//Asynchronous

// console.log("Day 1");
// console.log("Day 2");
// async function Order(){
//     const data = await "Day 3"
//     console.log(data);

// }
// Order()
// console.log("Day 4");

//Then catch()  Method

// fetch("https://dummyjson.com/products")
//     .then((res) => {
//         return res.json()

//     }).then((data) => {
//         console.log(data.products);

//     }).catch((error)=> {
//         console.log("Error", error);
        
//     })


       //Async awiat 

async function fetchData(){
    try {
     const response = await fetch("https://dummyjson.com/products")   
     const data = await response.json()
     console.log(data.products);
     
    } catch (error) {
console.log("Internal  server error, when call api", error);

    }
}

fetchData()



