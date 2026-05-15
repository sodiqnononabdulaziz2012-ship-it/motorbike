// const elBike = document.querySelector(".bike")

// let total = 16
// let counter = 1
// function updateUrl() {
//     return elBike.src = `./assets/bike-${counter}.svg`
// }

// const elPre = document.querySelector(".pre")
// const elNext = document.querySelector(".next")

// elPre.addEventListener("click", function(){
//     counter--
    
//     if(counter < 1){
//         counter = total
//     }
//     updateUrl()
// })

// elNext.addEventListener("click", function(){
//     counter++
    
//     if(counter > total){
//         counter = 1
//     }
//     updateUrl()
// })



const elBike = document.querySelector(".bike-img")
const elPre = document.querySelector(".pre")
const elNext = document.querySelector(".next")

let total = 16
let counter = 1

function updateUrl() {
    elBike.src = `./assets/bike-${counter}.svg`
}

elPre.addEventListener("click", function () {
    counter--

    if (counter < 1) {
        counter = total
    }

    updateUrl()
})

elNext.addEventListener("click", function () {
    counter++

    if (counter > total) {
        counter = 1
    }

    updateUrl()
})