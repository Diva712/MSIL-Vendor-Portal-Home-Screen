sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel"],
  function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("com.ingenx.vendor.controller.View1", {
      onInit: function () {
        //=========Busy Indicator Code=====================//

        // var oView = this.getView();
        // var oTable = oView.byId("vendorTable"); // table id from XML

        // // set busy before request
        // oTable.setBusy(true);

        //after processing you have to set busy indcator false

        //==========Busy Indicator Code End===============//

        // this.getOwnerComponent()
        //   .getModel()
        //   .read("/VENDORSet", {
        //     success: function (oData) {
        //       // extract results
        //       var aVendors = oData.results;

        //       // create JSON model with data
        //       var oJsonModel = new JSONModel(aVendors);

        //       // set to view
        //       oView.setModel(oJsonModel, "oJsonForView");

        //       //after processing you have to set busy indcator false
        //       // stop busy after success
        //       oTable.setBusy(false);
        //     }.bind(this),

        //     error: function (oError) {
        //       // stop busy even if error

        //       //after processing you have to set busy indcator false
        //       oTable.setBusy(false);

        //       // optional: log error
        //       console.error("Error while fetching vendors", oError);
        //     },
        //   });
      }
    });
  }
);
