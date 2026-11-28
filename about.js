function addtask(){
    let task = document.getElementById("task").value;

    if(task==""){
        alert("Please Enter a Task First");
        return;
    }
    let li = document.createElement("li");
            li.innerHTML = '<span>' + task + '</span>' +
            ' <button style="background-color: transparent; color:rgb(33, 204, 21); font-size:15px; margin:5px; " onclick="this.parentElement.querySelector(\'span\').style.textDecoration=\'line-through\'">Completed</button>' +
            ' <button style="background-color: transparent; color:red; font-size:15px; " onclick="this.parentElement.remove()">Delete</button>';
            li.style.margin = "8px";
            li.style.fontWeight = "900";
            li.style.fontSize = "20px";
            li.style.color = "white";


            document.getElementById("list").appendChild(li);

            document.getElementById("task").value = "";

}