function showCancel(primaryControl) {

    var formContext = primaryControl;

    var statusReason = formContext.getAttribute("statuscode").getValue();

    var flag = false;

    if (statusReason == 1 || statusReason == 4 || statusReason == 750610001 || statusReason == 750610000 || statusReason == 750610009) {

        flag = true;

        return flag;

    }

}