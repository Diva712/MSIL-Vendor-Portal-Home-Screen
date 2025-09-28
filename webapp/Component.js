/**
 * eslint-disable @sap/ui5-jsdocs/no-jsdoc
 */

sap.ui.define([
        "sap/ui/core/UIComponent",
        "sap/ui/Device",
        "com/ingenx/vendor/model/models"
    ],
    function (UIComponent, Device, models) {
        "use strict";

        return UIComponent.extend("com.ingenx.vendor.Component", {
            metadata: {
                manifest: "json"
            },

            /**
             * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
             * @public
             * @override
             */
            init: function () {
                // call the base component's init function
                UIComponent.prototype.init.apply(this, arguments);

                // enable routing
                this.getRouter().initialize();

                // set the device model
                this.setModel(models.createDeviceModel(), "device");



                //read data from the odata model and send it to json model

                let obModel = this.getModel("oModel");

                let obJson = this.getModel("oJson");

                obModel.read("/VENDORSet" , {
                    success:function(data){
                        obJson.setData(data);
                        console.log("Data : " + data);
                        console.log("Json : " + obJson);
                    }
                })
            }
        });
    }
);