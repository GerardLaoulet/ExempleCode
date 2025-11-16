 if(Ext.getBody().getViewSize().width > 1200){

       Ext.application({
        name: 'yesno',

        extend: 'yesno.Application',

        requires: [
            'yesno.view.main.Main'
        ],

        init: function(){

        },

        // The name of the initial view to create. With the classic toolkit this class
        // will gain a "viewport" plugin if it does not extend Ext.Viewport. With the
        // modern toolkit, the main view will be added to the Viewport.
        //
        mainView: 'yesno.view.main.Main'
        // mainView:ecran
        //-------------------------------------------------------------------------
        // Most customizations should be made to yesno.Application. If you need to
        // customize this file, doing so below this section reduces the likelihood
        // of merge conflicts when upgrading to new versions of Sencha Cmd.
        //-------------------------------------------------------------------------
    });

}else{
    Ext.application({
        name: 'yesno',

        extend: 'yesno.Application',

        requires: [
            'yesno.view.main.Main'
        ],

        init: function(){

        },

        // The name of the initial view to create. With the classic toolkit this class
        // will gain a "viewport" plugin if it does not extend Ext.Viewport. With the
        // modern toolkit, the main view will be added to the Viewport.
        //
        mainView: 'yesno.view.main.MobileMain'
        // mainView:ecran
        //-------------------------------------------------------------------------
        // Most customizations should be made to yesno.Application. If you need to
        // customize this file, doing so below this section reduces the likelihood
        // of merge conflicts when upgrading to new versions of Sencha Cmd.
        //-------------------------------------------------------------------------
    });
}

