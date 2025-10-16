function GetVisibleFields(executionContext)
{
    debugger;
    var formContext = executionContext.getFormContext();
    var fieldList = new Array();
    var letValue = formContext.getAttribute("aqu_jobisclearancerequired").getText();
    var clearance = "Is Clearance Required? - " + letValue + "\n" ;
    var tab = formContext.ui.tabs.get('tab_ServiceReasonQuestions');
    tab.sections.forEach(function (section, index) {
        var sec = section.getName();
        var vis = section.getVisible();
        if(vis == true)
        {
            section.controls.forEach(function (control, controlIndex)
            {
                var attribute = control.getAttribute(); 
                var attributename = attribute['_attributeName'];
                var type = formContext.getAttribute(attributename).getAttributeType()
                if (attribute != null)
                {
                    var label = control.getLabel();
                    if(type == 'optionset')
                    {
                        var value = formContext.getAttribute(attributename).getText();
                    }else{
                        var value = formContext.getAttribute(attributename).getValue();
                    }                    
                    var discription = label + " - " + value + "\n";
                    fieldList.push(discription);
                }
            });
        }
    });
    fieldList.push(clearance);
     let text = fieldList.toString().replaceAll(',','');
    formContext.getAttribute('aqu_description').setValue(text);   

}
