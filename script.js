document.getElementById('myform').addEventListener('submit', function(event) {
    event.preventDefault();
    const username = document.getElementById('username').value
    const email = document.getElementById('email').value

    if (username.lenght < 8){
        console.log('el usuario debe tener mas de 8 caracteres')
         return
    }
     if (username && email) {
        console.log(`usuario: ${username}`)
        console.log(`Email: ${email}`)
        console.log('TODO CORRECTO')
        
     }else{
        console.log('algunos campos no estan completos')
     }
})