        // Call back function      ()=>{}
        
// function display(a, b) {
//     console.log(a, b ());
    
// }
// display(10, ()=> {
//     return 50
// })


          //SetInterval

var set = setInterval(()=>{
    console.log("Saro");
    
}, 1000)

          //SetTimeout

setTimeout(() => {
    clearInterval(set)            
    console.log("SARAVANA");
    
}, 4000)

