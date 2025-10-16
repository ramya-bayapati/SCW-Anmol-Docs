function STonChange(executionContext){
    var formContext = executionContext.getFormContext();
    if(formContext.ui.getFormType() === 1 || formContext.ui.getFormType() === 2){
        formContext.getAttribute("aqu_servicereason").setValue(null);
    }
}