sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("playoutui.controller.ProductDetails", {
        onInit: function () {
            var oModel = new JSONModel();
            this.getView().setModel(oModel, "productModel");

            jQuery.ajax({
                type: "GET",
                url: "http://localhost:8080/api/products",
                dataType: "json",
                success: function (data) {
                    console.log("Backend data:", data); // 👀 debug
                    oModel.setProperty("/products", data);
                },
                error: function (xhr, status, error) {
                    MessageToast.show("Error loading products: " + error);
                }
            });
        },

        onRowPress: function (oEvent) {
            var oListItem = oEvent.getParameter("listItem");  // ✅ correct for selectionChange
            var oContext = oListItem.getBindingContext("productModel");

            if (oContext) {
                console.log("Selected product:", oContext.getObject()); // 👀 debug

                // bind detail page
                this.getView().byId("pg2").bindElement({
                    path: oContext.getPath(),
                    model: "productModel"
                });

                // show mid column
                this.getView().byId("flexi").setLayout("TwoColumnsMidExpanded");
            }
        }
    });
});
