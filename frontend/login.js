// Insert your code here

const registerButton = document.querySelector('#register')
const connection = document.querySelector('#connection')




registerButton.addEventListener('click',singInfunction)
connection.addEventListener('click',connectionFunction)


function singInfunction(){
    const name = document.querySelector('#registerName').value;
    const email = document.querySelector('#registerEmail').value;
    const password = document.querySelector('#registerPassword').value;

    fetch('http://localhost:3000/users/signup', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ password, name ,email}),
	}).then(response=>response.json()).then(result=>{
        console.log(result)
        if (result.result===true){
            window.location.assign('./index.html')
        }else{
            alert('Impossible to sign-up')
        }
    })




}



function connectionFunction(){
    const email = document.querySelector('#connectionEmail').value;
    const password = document.querySelector('#connectionPassword').value;
     fetch('http://localhost:3000/users/signin', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ password ,email}),
	}).then(response=>response.json()).then(result=>{
        if(result.result===true){
window.location.assign('./index.html')
        }
        else{
                        alert('Impossible to sign-in')

        }
    })

}