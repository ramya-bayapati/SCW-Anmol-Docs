function ServiceReason(executionContext)
{
var formContext = executionContext.getFormContext();
var ServiceReason = formContext.getAttribute("aqu_servicereason"); //selectid logical name
formContext.getControl("aqu_accessrestrictionsclearancerequirements").setVisible(false);
formContext.getControl("aqu_isthisaffectingfacilities").setVisible(false);
formContext.getControl("aqu_aqu_doyouhaveanassetno").setVisible(false);

var selectedReason = ServiceReason.getValue(); //selected reason value
alert(selectedReason);

}