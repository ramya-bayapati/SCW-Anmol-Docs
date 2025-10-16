function ServiceR(executionContext)
{
var formContext = executionContext.getFormContext();
var field = executionContext.getFormContext().getAttribute("aqu_servicereason");
formContext.getAttribute("aqu_servicereason").addOnChange(ShowHide);
//formContext.ShowHide();
if(field.getValue() != null){
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Alarm"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Bottled Water Request"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Choked Culvert/Gulley"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Choked Surface Water Drain"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Damage to 3rd Party Property"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Damage by 3rd Party to VWN Asset"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Desludge Septic Tank Request"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Empty Grease Trap Request"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "General Enquiry"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Hydrant Failure"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Leaking/Defective Stop Tap"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Leaking Hydrant"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Location of Services"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Low Pressure"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Missing/Broken/Damaged Cover"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "No Water"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Odour"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Overflow Running"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Pollution of River/Stream"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Pressure Complaint"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Sewer Backing up/not Overflowing"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Sewer Surcharging"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Shut off Water Supply"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Unauthorised Discharge"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Water Rising"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(true);}
if(formContext.getAttribute("aqu_servicereason").getValue()[0].name == "Other"){ formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(true);}
}
}

function ShowHide(executionContext){
var formContext = executionContext.getFormContext();
var OwnerId = formContext.getAttribute("aqu_servicereason").getValue();
if(OwnerId != null){
var selectedReason = OwnerId[0].name;


if(selectedReason === "Alarm"){
    
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(true);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
    
}
else{
    
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").controls.forEach((control, controlIndex) => {
        control.getAttribute.setValue(null); 
       });
       
}
if(selectedReason === "Bottled Water Request"){

    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(true);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
    

}
else{

    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").controls.forEach((control, controlIndex) => {
        control.getAttribute.setValue(null); 
       });
       
}
if(selectedReason === "Choked Culvert/Gulley"){
    
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(true);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
    
}
else{
    
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").controls.forEach((control, controlIndex) => {
        control.getAttribute.setValue(null); 
       });
    }
    if(selectedReason === "Choked Surface Water Drain"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }  

    if(selectedReason === "Damage to 3rd Party Property"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    } 

    if(selectedReason === "Damage by 3rd Party to VWN Asset"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    } 
    if(selectedReason === "Desludge Septic Tank Request"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    } 

    if(selectedReason === "Empty Grease Trap Request"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }  
    if(selectedReason === "General Enquiry"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }

    if(selectedReason === "Hydrant Failure"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }
    if(selectedReason === "Leaking/Defective Stop Tap"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }

    if(selectedReason === "Leaking Hydrant"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }

    if(selectedReason === "Location of Services"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }
     
    if(selectedReason === "Low Pressure"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }
    if(selectedReason === "Missing/Broken/Damaged Cover"){

    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }

    if(selectedReason === "No Water"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }
    if(selectedReason === "Odour"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }
    if(selectedReason === "Overflow Running"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }
    if(selectedReason === "Pollution of River/Stream"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }
    if(selectedReason === "Pressure Complaint"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }
    if(selectedReason === "Sewer Backing up/not Overflowing"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }
    if(selectedReason === "Sewer Surcharging"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }
    if(selectedReason === "Shut off Water Supply"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }
    if(selectedReason === "Unauthorised Discharge"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }
    if(selectedReason === "Water Rising"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(true);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(false);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }
    if(selectedReason === "Other"){
    
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_BottledWaterReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ChokedCulvertGulley").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_CSWD").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_3rdPartyProperty").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SludgeSepticTankReq").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_EmptyGrease").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_GeneralEnquiry").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_HydrantFailure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LeakingHydrant").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LocationofServices").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_LowPressure").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_MBDCover").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_NoWater").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Odour").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_OverflowRunning").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Pollution").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_PressureComplaint").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerBacking").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_SewerSurcharging").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_ShutoffWaterSupply").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_UnauthorisedDischarge").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_WaterRising").setVisible(false);
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").setVisible(true);
        
    }
    else{
        
        formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_ServiceReasonQuestions_section_Others").controls.forEach((control, controlIndex) => {
            control.getAttribute.setValue(null); 
           });
          
    }
}
}
/*else{
    var formContext = executionContext.getFormContext();
    var ServiceReason = formContext.getAttribute("aqu_servicereason"); 
    ServiceReason.addOnChange(ShowHide);

    
    formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get("tab_3_section_Alarm").setVisible(false);
}



