// 'https://dummyjson.com/quotes'

let r= new XMLHttpRequest();

r.onload= function(){
    if (r.readyState==4 && r.status==200){
        let response= JSON.parse(r.responseText)
        let quote= response.quote;
        let author= response.author;
        console.log(response);
        console.log(quote)
        console.log(author)
        let container =document.querySelector(".qoutes");
       container.innerHTML=`
       <div class="qoute_card">
       <h2 class="Qoute">${quote}</h2>
        <h4 class='auther'>${author}</h4 >
        </div>
        `
    }
}
let btn=document.querySelector('.change')
btn.addEventListener("click",() =>{
let randomValue= Math.ceil(Math.random()*1200)

r.open("GET",`https://dummyjson.com/quotes/${randomValue}`,true);
r.send()
});