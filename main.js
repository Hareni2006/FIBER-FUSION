function enterPortal(type){

    localStorage.setItem("loomlinkUser", type);

    if(type === "customer"){
        window.location.href = "customer/dashboard.html";
    } else {
        window.location.href = "weaver/dashboard.html";
    }
}