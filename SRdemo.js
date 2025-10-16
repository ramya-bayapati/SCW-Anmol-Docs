function ServiceR(executionContext)
{
var formContext = executionContext.getFormContext();
var field = executionContext.getFormContext().getAttribute("aq_servicereason");
formContext.getAttribute("aq_servicereason").addOnChange(ShowHide);
//formContext.ShowHide();
if(field.getValue() != null){
if(formContext.getAttribute("aq_servicereason").getValue()[0].name == "Alarm"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(true);}
if(formContext.getAttribute("aq_servicereason").getValue()[0].name == "Bottled Water Request"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(true);}
}
}

function ShowHide(executionContext){
var formContext = executionContext.getFormContext();
var OwnerId = formContext.getAttribute("aq_servicereason").getValue();
if(OwnerId != null){
var selectedReason = OwnerId[0].name;


if(selectedReason === "Alarm"){
    
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(true);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        
}
else{
    
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").controls.forEach((control, controlIndex) => {
        control.getAttribute.setValue(null); 
       });
       
}
if(selectedReason === "Bottled Water Request"){

    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(true);
    

}
else{

    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").controls.forEach((control, controlIndex) => {
        control.getAttribute.setValue(null); 
       });
    }
}
}
