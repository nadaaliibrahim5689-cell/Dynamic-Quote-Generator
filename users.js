let xhr= new XMLHttpRequest();

xhr.onload=function(){
    if(xhr.readyState==4 && xhr.status==200){
        let response= JSON.parse(xhr.responseText)
        let users=response.data;
        console.log(users);

        users.map(function(user){
            document.write(`${user.first_name} <br>`)
        })
    }
}
let number=Math.ceil(Math.random()*2)
xhr.open("GET",`https://reqres.in/api/users?page=${number}`,true)
xhr.send() ;