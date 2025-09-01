sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("playoutui.controller.Admin", {
        onInit: function () {
            // Create JSON model and load backend data
            var oModel = new JSONModel();
            oModel.loadData("http://localhost:8080/api/products");
            this.getView().setModel(oModel, "productModel");
        },

        onAddEmployee: function () {
            var oInp1 = this.byId("inp1");
            var oInp2 = this.byId("inp2");
            var oInp3 = this.byId("inp3");
            var oInp4 = this.byId("inp4");
            var oInp5 = this.byId("inp5");

            var in1 = oInp1.getValue();
            var in2 = oInp2.getValue();
            var in3 = oInp3.getValue();
            var in4 = oInp4.getValue();
            var in5 = oInp5.getValue();

            if (in1) {
                var oNewProduct = {
                    id: in1,
                    name: in2,
                    price: in3,
                    desp: in4,
                    offer: in5
                };

                // 🔹 Send data to Spring Boot backend
                jQuery.ajax({
                    type: "POST",
                    url: "http://localhost:8080/api/products",
                    contentType: "application/json",
                    data: JSON.stringify(oNewProduct),
                    success: function () {
                        MessageToast.show("Product added successfully!", { duration: 2000 });

                        // 🔹 Reload data from backend to update table
                        var oModel = this.getView().getModel("productModel");
                        oModel.loadData("http://localhost:8080/api/products");
                    }.bind(this),  // 🔑 bind 'this' to access getView()

                    error: function (xhr, status, error) {
                        MessageToast.show("Error saving product: " + error, { duration: 3000 });
                    }
                });

                // clear inputs
                oInp1.setValue("");
                oInp2.setValue("");
                oInp3.setValue("");
                oInp4.setValue("");
                oInp5.setValue("");
            }
        }
    });
});
