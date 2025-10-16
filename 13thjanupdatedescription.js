function ServiceR(executionContext) {
    var formContext = executionContext.getFormContext();
    var field = formContext.getAttribute("aq_servicereason").getValue();
    var sections = ["tab_3_section_Alarm","tab_ServiceReasonQuestions_section_BottledWaterReq","tab_ServiceReasonQuestions_section_ChokedCulvertGulley","tab_ServiceReasonQuestions_section_CSWD","tab_ServiceReasonQuestions_section_3rdPartyProperty","tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset","tab_ServiceReasonQuestions_section_SludgeSepticTankReq","tab_ServiceReasonQuestions_section_EmptyGrease","tab_ServiceReasonQuestions_section_GeneralEnquiry","tab_ServiceReasonQuestions_section_HydrantFailure","tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap","tab_ServiceReasonQuestions_section_LeakingHydrant","tab_ServiceReasonQuestions_section_LocationofServices","tab_ServiceReasonQuestions_section_LowPressure","tab_ServiceReasonQuestions_section_MBDCover","tab_ServiceReasonQuestions_section_NoWater","tab_ServiceReasonQuestions_section_Odour","tab_ServiceReasonQuestions_section_OverflowRunning","tab_ServiceReasonQuestions_section_Pollution","tab_ServiceReasonQuestions_section_PressureComplaint","tab_ServiceReasonQuestions_section_SewerBacking","tab_ServiceReasonQuestions_section_SewerSurcharging","tab_ServiceReasonQuestions_section_ShutoffWaterSupply","tab_ServiceReasonQuestions_section_UnauthorisedDischarge","tab_ServiceReasonQuestions_section_WaterRising","tab_ServiceReasonQuestions_section_Others"];
    if(field != null){
        for(var i = 0; i < sections.length; i++)
        {
        var section = sections[i];
    if(field[0].name == "Alarm" & section == "tab_3_section_Alarm"){
    //var al1 = formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").getAttribute("aq_accessrestrictionsclearancerequirements");
    var al1 = formContext.ui.controls.get("aq_accessrestrictionsclearancerequirements").getLabel();
    alert(al1);
    var al2 = formContext.ui.controls.get("aq_isclearancerequired").getValue();
    formContext.getAttribute("aq_description").setValue("Access Restrictions/Clearance requirements -" +al1 + "   Is Clearance Required - "  +al2);
}
}
    }
}





    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").controls.forEach((control, controlIndex) => {
        
             //var x = control.getAttribute.getLabel() + control.getAttribute.getValue();
             var x = control.getAttribute();
             var y = x.getLabel() + x.getValue();
             var description = null;
             description = description + y;
      });


      ---


      function ServiceR(executionContext) {
        var sections = ["tab_3_section_Alarm","tab_ServiceReasonQuestions_section_BottledWaterReq"];
        var formContext = executionContext.getFormContext();
        var field = executionContext.getFormContext().getAttribute("aq_servicereason").getValue();
    if(field != null){
        for(var i = 0; i < sections.length; i++)
        {
        var section = sections[i];
        if (field[0].name == "Alarm" & section == "tab_3_section_Alarm") {
            alert(field[0].name);
         for(var j= 0; j < sections.length; j++){
        var section1 = sections[j];
        SectionDisplayState(executionContext,section1,false);
        }
//UpdateDescription(executionContext);
        SectionDisplayState(executionContext,section,true);
        


//formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).setVisible(true);

     break;
         }

        else{
      
       //SectionDisplayState(executionContext,section,false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
           control.getAttribute.setValue(null); 
          });
           } 

         if (field[0].name == "Bottled Water Request"  & section == "tab_ServiceReasonQuestions_section_BottledWaterReq") {

               alert(field[0].name);
                for(var j = 0; j < sections.length; j++){
                var section1 = sections[j];
                SectionDisplayState(executionContext,section1,false);
                }
               SectionDisplayState(executionContext,section,true);
            //formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).setVisible(true);
        
            break;
            }
            else{
            //SectionDisplayState(executionContext,section,false);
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
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(sectionName).setVisible(sectionIsVisible);
    
    }

function UpdateDescription(executionContext){
formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").controls.forEach((control, controlIndex) => {
    alert(control.getAttribute.getLabel());
         var x = control.getAttribute.getLabel() + control.getAttribute.getValue();
alert(x);
            var description = null;
         description = description + x;
     
  });
}
       

function UpdateDescription(executionContext){
    alert("Inside UpdateD function");
    var formContext = executionContext.getFormContext();
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").controls.forEach((control, controlIndex) => {
        alert(control.getAttribute.getLabel());
             var x = control.getAttribute.getLabel() 
    var y = control.getAttribute.getValue();
    var IsCR = formContext.ui.controls.get("aq_isclearancerequired").getValue();
    alert(x);
                var description = null;
    formContext.getAttribute("aq_description").setValue(description + x + "-" +y + "\n" +  "Is Clearance Required? "+IsCR);
             //description = description + x;
         
      });
    }