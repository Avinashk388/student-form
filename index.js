// const form=document.querySelector('form')


// how to access the input value in form like name =rohit age=23like thisto humein rohit ar age pai acces kaise milegi
//1st click
// form.addEventListener('click',(event)=>{
// // abhi to click ka use kar rahe to afetr click the button tb value mil rahi hai
// console.log(event.target)//ye to ho gya child accesss with parent bubbling se
// console.log(event.target.id)//isse un sb child ke id ka access mil jata hai
// console.log(event.target.value)//isse humien jo name age fill hu wo value ka accesss mil jata
// })


// ab isme more type of event button aate hai 
//ist input
// form.addEventListener('input',(event)=>{
//     console.log(event.target.value)
// })//isme saath he show hota rahega console mai jaise jaise hm input dalte rahenge waise show hta rahegga
// //3rd change

// form.addEventListener('change',(event)=>{
//     console.log(event.target.value)
// })//isme hai ki  fill up box ke bahar kahi v click margenge access  ho jayega value ko
// //4th focus
// form.addEventListener('focus',(event)=>{
//     console.log(event.target.value)
// })



// // click mai v type hai
// form.addEventListener('click',(event)=>{
//     // console.log(event.target.value)
//     console.log("single click")
// })



// submit
// form.addEventListener('submit',(event)=>{
//     // console.log(event.target.value)
//     console.log("form Submitted")
// })//iska kaama by defaukt form submit hona he hota hai


// reset
// form.addEventListener('reset',(event)=>{
//     console.log("from reset")
// })///by default html mai  for submit de rakha ha to isliye ye form reset nhi hoga 
// agar form reset karwana hai to humien pahele html wale code mai submit se rest karnahoga 

// preventdefault();
// iska use karke hum form ki submited value ko dekh payenge console pai afet submission v
//example 
//  form.addEventListener('click',(event)=>{
//     event.preventDefault();

//     const first=document.getElementById("first")
//     console.log(first.value)


//     const second=document.getElementById("second")
//     console.log(second.value)


//     const third=document.getElementById("third")
//     console.log(third.value)

//     const display=document.getElementById("result")
//     display.innerText= `${first.value} ${second.value} ${third.value}`;
    
//  })


//  how to at one time cover all values access
// new FormData()API use 

// const form=document.querySelector('form')//accessing the form first
// form.addEventListener('submit',(event)=>{
//     event.preventDefault();

//     const data=new FormData(form)//throgh this its are give the option for iterate the value for accessing
    // through iterate the for loop
    // for(let sunder of data.keys())
    //     console.log(sunder)

    // through array from
    // console.log(Array.from(data.keys()))
    // console.log(Array.from(data.values()))

    // through entries()
    // for(let sunder of data.entries())
    //     console.log(sunder)

    // through the destructured
//     for(let [sunder,valu] of data.entries())
//         console.log(sunder,valu) 
// })
// const data=new FormData(form)//throgh this its are give the option for iterate the value for accessing
// // through iterate the for loop
// for(let sunder of data.values())
//     console.log(sunder)