function ServiceR(executionContext) {
    debugger;
        var sections = ["tab_3_section_Alarm","tab_ServiceReasonQuestions_section_BottledWaterReq"];

    var formContext = executionContext.getFormContext();
    var field = executionContext.getFormContext().getAttribute("aqu_servicereason").getValue();
    if(field != null){
var selectedReason = field[0].name;
    for(var i in sections)
    {
var section = sections[i];
       if (field[0].name == "Alarm") {
alert("Inside IF alarm   " +section);
    //var section = sections[i];
    //SectionDisplayState(executionContext,section,false);
formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(sections[i]).setVisible(true);
    }
    else{
alert("else if alarm");
       SectionDisplayState(executionContext,section,false);
       formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
           control.getAttribute.setValue(null); 
          });
          
    }
    if (field[0].name == "Bottled Water Request") {
alert("inside if bot");
      // var section = sections[i];
      // SectionDisplayState(executionContext,section,false);
formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(sections[i]).setVisible(true);
       }
       else{
alert("inside else bot   " +section);
          SectionDisplayState(executionContext,section,false);
          formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
              control.getAttribute.setValue(null); 
             });
             
      }
    }
    }
    }
    
    
    
    function SectionDisplayState(executionContext,sectionName,sectionIsVisible) {
    //Hide or Show Sections 
    var formContext = executionContext.getFormContext();
   formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(sectionName).setVisible(true);
    
    }