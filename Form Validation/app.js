var username = document.querySelector("#Username");
var email = document.querySelector("#Email");
var password = document.querySelector("#Password");
var cpassword= document.querySelector("#Cpassword");

function CheckValidation()
{
    if(username.value.trim() =="")
{
    alert("enter your user name");
    username.focus();
    return false;
}



    else if(email.value.trim() =="")
{
    alert("enter your email");
    email.focus();
    return false;
}



    else if(password.value.trim() =="")
{
    alert("enter your password");
    password.focus();
    return false;
}


    else if(cpassword.value.trim() =="")
{
    alert("confirm password");
    cpassword.focus();
    return false;
}


else if( password.value != cpassword.value){
    alert("password does not match");
    cpassword.focus();
    return false;
}
};