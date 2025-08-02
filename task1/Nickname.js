let username;
let newName;

const surnames = ["Geller", "Tribbiani", "Buffay", "Green", "Bing", "Wheeler", "Hannigan"];

document.getElementById("submit").onclick = function(){
    username  = document.getElementById("name").value;//get value from textbox on button click
    giveNickName(username);

}

function giveNickName(username)
{
    const randomIndex = Math.floor(Math.random()*7);

    if(username.length <4)
    {
        username = username.padEnd(4," ");
        newName = username + surnames[randomIndex];
        console.log(newName);
        
        
    }

    else
    {
        newName = username.slice(0,4) +" "+ surnames[randomIndex];
        console.log(newName);
    }

}
