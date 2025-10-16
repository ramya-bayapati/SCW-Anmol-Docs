function checkRegarding(executionContext){
    var formContext = executionContext.getFormContext();
    var regarding= formContext.getAttribute("regardingobjectid").getValue();

    if(regarding== null){
        formContext.getControl("regardingobjectid").setNotification("Required fields must be filled in.", "101");
    }
    else{
        formContext.getControl("regardingobjectid").clearNotification("101");
    }
}