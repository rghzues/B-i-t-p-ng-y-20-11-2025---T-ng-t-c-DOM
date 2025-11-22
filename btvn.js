function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value.trim();

    if (text === "") {
        alert("Bạn phải nhập công việc!");
        return;
    }

    let ul = document.getElementById("taskList");


    let li = document.createElement("li");

 
    let span = document.createElement("span");
    span.textContent = text;

    
    let doneBtn = document.createElement("button");
    doneBtn.textContent = "Hoàn thành";
    doneBtn.className = "btn";
    doneBtn.onclick = function() {
        span.classList.toggle("done");
    };

    
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Xóa";
    deleteBtn.className = "btn";
    deleteBtn.onclick = function() {
        ul.removeChild(li);
    };

    li.appendChild(span);
    li.appendChild(doneBtn);
    li.appendChild(deleteBtn);

    ul.appendChild(li);

    input.value = "";
}
