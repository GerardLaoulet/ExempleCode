Ext.define('yesno.view.main.Message', {
    extend:'Ext.window.Window',
    closeAction:'hide',
    itemId:'messageId',
    singleton:true,
    alternateClassName:'Message',
    modal:true,
    controller:'main',
    viewModel:'main',

    requires:[
        'yesno.view.main.MainController',
        'yesno.view.main.MainModel',
    ],

    width: 520,
    height:350,

    // x:600,
    // y:100,

    header:false,
    bodyBorder:false,
    border:false,

    bodyStyle:'background-color:transparent;border: solid 0px transparent !important;',
    style:'background-color:transparent;border: solid 0px transparent !important;',
    titleAlign:'center',
    layout:{
        type:'vbox',
        align:'center',
        pack:'start'
    },
    items:[
        {
             xtype:'label', // 6 ecranPrincipal | Ecran Conditions d'utilisation et politique de confidentialité
             width:'100%',
             height:'60%',
             margin:'5 0 0 0',
             bind:'<center><font style="color:#A2A2A2;font-size:20px;font-weight:bold;">MESSAGE<center></font><br><center><font style="color:#A2A2A2;font-size:16px;font-weight:bold;">{message}<center></font>'
             // html:'<center><font style="color:#A2A2A2;font-size:16px;font-weight:bold;">CONDITIONS D\'UTILISATION ET POLITIQUES DE CONFIDENTIALITE</font></center>',
        },
        {
            xtype: 'button',
            margin : '6 2 0 2',
            width: 100,
            cls: 'x-button-inscription',
            text:'Quitter',
            handler:'onQuitterMessage'
        }
    ]
});