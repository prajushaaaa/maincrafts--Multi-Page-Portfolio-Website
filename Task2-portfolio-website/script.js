```javascript
document
.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let name =
    document.getElementById("name").value.trim();

    let email =
    document.getElementById("email").value.trim();

    let message =
    document.getElementById("message").value.trim();

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name === ""){
        alert("Please enter your name.");
        return;
    }

    if(!emailPattern.test(email)){
        alert("Please enter a valid email.");
        return;
    }

    if(message === ""){
        alert("Please enter your message.");
        return;
    }

    alert("Message sent successfully!");

    this.reset();
});
```
