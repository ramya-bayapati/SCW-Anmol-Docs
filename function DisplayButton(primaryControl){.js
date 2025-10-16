function DisplayButton(primaryControl){
    var formContext = primaryControl;
    var statusReason = formContext.getAttribute("statuscode").getValue();
    var WorkAllocatedTo = formContext.getAttribute("aqu_workallocatedto").getValue();
    //alert(statusReason);
    var flag = true;
    if(statusReason == 1 || statusReason == 750610000 || statusReason == 750610009 || statusReason == 750610001)
    {
        if(WorkAllocatedTo == 750610001 && statusReason == 1)
        {
            flag = false;
        }
        return flag;
    }
}




