function GetVisibleFields(executionContext)

{

    var formContext = executionContext.getFormContext();

    var fieldList = new Array();

    var letValue = formContext.getAttribute("aqu_jobisclearancerequired").getText();

    //var letLable = formContext.getAttribute("aqu_jobisclearancerequired").Label();

    var clearance = ("Is Clearance Required? -" + letValue + "\n");

    var tab = formContext.ui.tabs.get('tab_ServiceReasonQuestions');

    tab.sections.forEach(function (section, index) {

        var sec = section.getName();

        var vis = section.getVisible();

        if(vis == true)

        {

            section.controls.forEach(function (control, controlIndex)

            {

   

                var attribute = control.getAttribute();

               

                if (attribute != null)

                {

                    var label = control.getLabel();

                    var value = control.getValue();

                    var discription = label + "-" + value + "\n";

                    fieldList.push(discription);

                }

            });

        }

    });

    fieldList.push(clearance);

    let text = fieldList.toString();

    formContext.getAttribute('aqu_description').setValue(text);

   

}