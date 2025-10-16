async function triggerFlowForFieldTask(executionContext, progressIndicatorText, environmentVariableName) {

    Xrm.Utility.showProgressIndicator(progressIndicatorText);
    formContext =  executionContext;
      try {
          var RequestUrl =await Xrm.WebApi.retrieveMultipleRecords("environmentvariablevalue", "?$select=value&$expand=EnvironmentVariableDefinitionId&$filter=(EnvironmentVariableDefinitionId/schemaname eq '" + environmentVariableName + "')");
          var Url = RequestUrl.entities[0].value;
        } catch (error) {
            Xrm.Navigation.openErrorDialog({
              details: error.message,
              message: 'A problem occurred while retrieving an Environment Variable value. Please contact support.'
          });
      }
     
      var fieldTaskId = formContext.data.entity.getId();
      var currentFieldTaskId = fieldTaskId.replace(/[{}]/g, "");
      if (fieldTaskId != null && fieldTaskId != "") {
      await fetch(flowUrl, {
        method: "POST",
        headers: {
        "content-type": "application/json"
        },
        
        body: JSON.stringify({ "FieldTaskId": currentFieldTaskId })
        });
    }
    else {
        Xrm.Utility.closeProgressIndicator();
    }
    
  
    fetch(Url, requestOptions)
    .then(response => {
             Xrm.Utility.closeProgressIndicator();
             if (response.status != 200) {
                 response.text().then(body => {
                     handleError(body);
                 });
             } 
         })
   .then(result => console.log(result))
   .catch(function(error) {
             handleError(error);
         });
   
   
   function handleError(error)
    {
     Xrm.Utility.closeProgressIndicator();
     showMessageDialog("Error", error);
    }
   
   function showMessageDialog(messageTitle, message) {
     var message1 = JSON.parse(message);
     var alertStrings = {
         confirmButtonLabel: "OK",
         text: message1["error"]["message"],
         title: messageTitle
     };
     var alertOptions = {
         height: 120,
         width: 260
     };
     Xrm.Navigation.openAlertDialog(alertStrings, alertOptions);
    }
  }