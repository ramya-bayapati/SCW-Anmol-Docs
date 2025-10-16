async function CancelFieldTask(executionContext) {

    Xrm.Utility.showProgressIndicator("Cancelling Field Task...");
    formContext =  executionContext;
    var HttpRequestUrl = "aqu_CancelFieldTask";
    try {
          var RequestUrl =await Xrm.WebApi.retrieveMultipleRecords("environmentvariablevalue", "?$select=value&$expand=EnvironmentVariableDefinitionId&$filter=(EnvironmentVariableDefinitionId/schemaname eq '" + HttpRequestUrl + "')");
          var Url = RequestUrl.entities[0].value;
        } catch (error) {
            Xrm.Navigation.openErrorDialog({
              details: error.message,
              message: 'A problem occurred while retrieving an Environment Variable value. Please contact support.'
          });
      }
     //alert("Retrieved environment variable URL: " + Url);
     
     var myHeaders = new Headers();
     myHeaders.append("Content-Type", "application/json");
     var fieldtaskid = formContext.data.entity.getId();
     if (fieldtaskid != null && fieldtaskid != "") {
        var raw = JSON.stringify({
            "reference": fieldtaskid
          });
     }
     else {
         Xrm.Utility.closeProgressIndicator();
         alert("No records selected!");
     }
     var requestOptions = {
          method: 'POST',
          headers: myHeaders,
          body: raw,
        redirect: 'follow'
      };
  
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