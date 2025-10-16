  function ServiceR(executionContext) {
            var sections = ["tab_3_section_Alarm","tab_ServiceReasonQuestions_section_BottledWaterReq","tab_ServiceReasonQuestions_section_ChokedCulvertGulley","tab_ServiceReasonQuestions_section_CSWD","tab_ServiceReasonQuestions_section_3rdPartyProperty","tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset","tab_ServiceReasonQuestions_section_SludgeSepticTankReq","tab_ServiceReasonQuestions_section_EmptyGrease","tab_ServiceReasonQuestions_section_GeneralEnquiry","tab_ServiceReasonQuestions_section_HydrantFailure","tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap","tab_ServiceReasonQuestions_section_LeakingHydrant","tab_ServiceReasonQuestions_section_LocationofServices","tab_ServiceReasonQuestions_section_LowPressure","tab_ServiceReasonQuestions_section_MBDCover","tab_ServiceReasonQuestions_section_NoWater","tab_ServiceReasonQuestions_section_Odour","tab_ServiceReasonQuestions_section_OverflowRunning","tab_ServiceReasonQuestions_section_Pollution","tab_ServiceReasonQuestions_section_PressureComplaint","tab_ServiceReasonQuestions_section_SewerBacking","tab_ServiceReasonQuestions_section_SewerSurcharging","tab_ServiceReasonQuestions_section_ShutoffWaterSupply","tab_ServiceReasonQuestions_section_UnauthorisedDischarge","tab_ServiceReasonQuestions_section_WaterRising","tab_ServiceReasonQuestions_section_Others"];
            var formContext = executionContext.getFormContext();
            var field = executionContext.getFormContext().getAttribute("aqu_servicereason").getValue();
        if(field != null){
            for(var i = 0; i < sections.length; i++)
            {
            var section = sections[i];
            if (field[0].name == "Alarm" & section == "tab_3_section_Alarm") {
            for(var j= 0; j < sections.length; j++){
            var section1 = sections[j];
            ShowHide(executionContext,section1,false);
            }
            ShowHide(executionContext,section,true);
        
         break;
             }

            else{
            formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
               control.getAttribute.setValue(null); 
              });
               } 
    
             if (field[0].name == "Bottled Water Request"  & section == "tab_ServiceReasonQuestions_section_BottledWaterReq") {
  
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }

                if (field[0].name == "Choked Culvert/Gulley" & section == "tab_ServiceReasonQuestions_section_ChokedCulvertGulley") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Choked Surface Water Drain" & section == "tab_ServiceReasonQuestions_section_CSWD") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Damage to 3rd Party Property" & section == "tab_ServiceReasonQuestions_section_3rdPartyProperty") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Damage by 3rd Party to VWN Asset" & section == "tab_ServiceReasonQuestions_section_by3rdpartytoVWNasset") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Desludge Septic Tank Request" & section == "tab_ServiceReasonQuestions_section_SludgeSepticTankReq") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Empty Grease Trap Request" & section == "tab_ServiceReasonQuestions_section_EmptyGrease") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "General Enquiry" & section == "tab_ServiceReasonQuestions_section_GeneralEnquiry") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Hydrant Failure" & section == "tab_ServiceReasonQuestions_section_HydrantFailure") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Leaking/Defective Stop Tap" & section == "tab_ServiceReasonQuestions_section_LeakingDefectiveStopTap") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Leaking Hydrant" & section == "tab_ServiceReasonQuestions_section_LeakingHydrant") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Location of Services" & section == "tab_ServiceReasonQuestions_section_LocationofServices") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Low Pressure" & section == "tab_ServiceReasonQuestions_section_LowPressure") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Missing/Broken/Damaged Cover" & section == "tab_ServiceReasonQuestions_section_MBDCover") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "No Water" & section == "tab_ServiceReasonQuestions_section_NoWater") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Odour" & section == "tab_ServiceReasonQuestions_section_Odour") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Overflow Running" & section == "tab_ServiceReasonQuestions_section_OverflowRunning") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Pollution of River/Stream" & section == "tab_ServiceReasonQuestions_section_Pollution") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Pressure Complaint" & section == "tab_ServiceReasonQuestions_section_PressureComplaint") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Sewer Backing up/not Overflowing" & section == "tab_ServiceReasonQuestions_section_SewerBacking") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Sewer Surcharging" & section == "tab_ServiceReasonQuestions_section_SewerSurcharging") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Shut off Water Supply" & section == "tab_ServiceReasonQuestions_section_ShutoffWaterSupply") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Unauthorised Discharge" & section == "tab_ServiceReasonQuestions_section_UnauthorisedDischarge") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Water Rising" & section == "tab_ServiceReasonQuestions_section_WaterRising") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                if (field[0].name == "Other" & section == "tab_ServiceReasonQuestions_section_Others") {
    
                    for(var j = 0; j < sections.length; j++){
                    var section1 = sections[j];
                    ShowHide(executionContext,section1,false);
                    }
                   ShowHide(executionContext,section,true);
                            
                break;
                }
                else{
                formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(section).controls.forEach((control, controlIndex) => {
                       control.getAttribute.setValue(null); 
                      });
            
                }
                }
                }
                }
                   
    function ShowHide(executionContext,sectionName,sectionIsVisible) {
            var formContext = executionContext.getFormContext();
            formContext.ui.tabs.get("tab_ServiceReasonQuestions").sections.get(sectionName).setVisible(sectionIsVisible);
        
        }