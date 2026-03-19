sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("project1.controller.View1", {
        async onInit() {
            

                    const oModel = this.getOwnerComponent().getModel(); // default V4 model
                    const oModel2 = this.getOwnerComponent().getModel("secureservice");
                    const oModel3 = this.getOwnerComponent().getModel("actionfuction");
                    const oModel4 = this.getOwnerComponent().getModel("externaltrio");



                    ///////////////////////////Function Calling////////////////////////////
                    const oFn = oModel3.bindContext("/successFunction(...)"); // keep exact name
                    await oFn.execute();
                    const res = await oFn.requestObject(); // { ok, message, echo }
                    ///////////////////////////////////////////////////////////////////////

                    // Bind to the entity set
                    const oListBinding = oModel.bindList("/student");  // <-- just the entity set path
                    const oListBinding2 = oModel.bindList("/employee");  // <-- just the entity set path
                    const oListBinding3 = oModel.bindList("/recurringStudent");  // <-- just the entity set path


                    const secureListBinding = oModel2.bindList("/Employee");
                    const externalconnection = oModel4.bindList("/customers");

                    // Request first 100 contexts and turn them into plain JS objects
                    const aCtx = await oListBinding.requestContexts(0, 100);
                    const aCtx2 = await oListBinding2.requestContexts(0, 100);
                    const aCtx3 = await oListBinding3.requestContexts(0, 100);

                    const secureContext = await secureListBinding.requestContexts(0,100);
                    const externalconnectioncontext  = await externalconnection.requestContexts(0,100);



                    const aData = await Promise.all(aCtx.map(ctx => ctx.requestObject()));
                    const aData2 = await Promise.all(aCtx2.map(ctx => ctx.requestObject()));
                    const aData3 = await Promise.all(aCtx3.map(ctx => ctx.requestObject()));

                    const securedata = await Promise.all(secureContext.map(ctx => ctx.requestObject()));
                    const ext = await Promise.all(externalconnectioncontext.map(ctx => ctx.requestObject()));

                    console.table(aData);  // <-- now you’ll see rows (one object per entity)
                    console.table(aData2);  // <-- now you’ll see rows (one object per entity)
                    console.table(aData3);  // <-- now you’ll see rows (one object per entity)



                    console.table(securedata);
                    console.table(ext)
                    console.log(res);

        }
    });
});