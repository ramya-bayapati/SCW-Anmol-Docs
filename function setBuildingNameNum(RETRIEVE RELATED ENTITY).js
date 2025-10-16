function setBuildingNameNum(executionContext) {

    var formContext = executionContext.getFormContext();

    var addressId = formContext.getAttribute("aqu_address").getValue();

    if (addressId !== null && addressId !== undefined) {
        Xrm.WebApi.online.retrieveRecord("aqu_address", addressId[0].id, "?$select=aqu_buildingnamenumber").then(
            function success(result) {

                var buildingNameNum = result["aqu_buildingnamenumber"];

                formContext.getAttribute("aqu_buildingnumbername").setValue(buildingNameNum);
            },

            function (error) {
            }
        );
    }
}


----
    referred -
    StartDateValidationOnChange: function (executionContext) {

        var formContext = executionContext.getFormContext();

        var ContractId = formContext.getAttribute("sla_contractid").getValue()[0].id;

        if (ContractId !== null && ContractId !== undefined) {

            Xrm.WebApi.online.retrieveRecord("sla_contract", ContractId, "?$select=sla_startdate,sla_enddate").then(

                function success(result) {

                    var StartDate = result["sla_startdate"];

                    var EndDate = result["sla_enddate"];

                    const ContractStartDate = new Date(StartDate);

                    const ContractEndDate = new Date(EndDate);

                    const AdjustmentRateStartDate = formContext.getAttribute("sla_startdate").getValue();

                    const AdjustmentRateEndDate = formContext.getAttribute("sla_enddate").getValue();



                },

                function (error) {

                }

            );

        }

    },