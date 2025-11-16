Ext.define('yesno.view.main.Main', {
    extend: 'Ext.form.Panel',
    xtype: 'app-main',

    requires: [
        'Ext.plugin.Viewport',
        'Ext.window.MessageBox',

        'yesno.view.main.MainController',
        'yesno.view.main.MainModel',
        'yesno.view.main.List'
    ],

    controller: 'main',
    viewModel: 'main',
    header:false,

    responsiveConfig:{
        landscape:{
        tabPosition:'left'
        },
        portrait:{
        tabPosition:'top'
        }
    },
    layout:'card',

    items: [
        {
            xtype: 'formaccueil' // Ecran 0
        },
        {
            xtype:'formworkspacemorale', // Ecran 1
        },
        {
            xtype:'formworkspacephysique', // Ecran 2
        }
    ]
});