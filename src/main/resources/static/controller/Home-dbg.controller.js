sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function(Controller) {
    "use strict";

    return Controller.extend("playoutui.controller.Home", {
        onInit: function() {
            // your logic
        },
        onUserPress: function(){
            this.getOwnerComponent().getRouter().navTo("ProductDetails");
        },
        onAdminPress: function(){
            this.getOwnerComponent().getRouter().navTo("Admin")
        }
    });
});
