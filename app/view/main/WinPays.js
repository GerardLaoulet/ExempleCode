Ext.define('yesno.view.main.WinPays', {
    extend:'Ext.window.Window',
    closeAction:'hide',
    itemId:'winpaysId',
    singleton:true,
    alternateClassName:'WinPays',
    modal:true,
    controller:'main',
    viewModel:'main',

    requires:[
        'yesno.view.main.MainController',
        'yesno.view.main.MainModel',
    ],

    width: 800,
    height:450,

    // x:600,
    // y:100,

    header:false,
    bodyBorder:false,
    border:false,

    bodyStyle:'background-color:transparent;border: solid 0px transparent !important;',
    style:'background-color:transparent;border: solid 0px transparent !important;',
    // title: 'DETAILS ALLOCATION',
    titleAlign:'center',
    layout:{
        type:'vbox',
        align:'center',
        pack:'start'
    },
    items:[
       {
            xtype:'gridpanel',
            name:'Nation',
            scrollable:true,
           // multiSelect: true,
           // selModel: 'checkboxmodel',
            reference:'gridlistepays',
            width:'100%',
            height:'98%',
            margin:'2 0 0 0',
            store: {
                type: 'nation'
            },
            listeners: {
                select: 'onSelectionnerPays'
            },
            defaultAlign:'left',
            title:'Liste des pays',
            tools: [
                {
                    xtype: 'button',
                    text:'Fermez',
                    tooltip: 'Fermez la fenetre des pays',
                    cls:'x-button-bas-page',
                    handler: 'onFermerWinPays'
                }
            ],
            dockedItems: [
                {
                    xtype: 'pagingtoolbar',
                    store: NationStore,
                    dock: 'bottom',
                    displayInfo: true
                }
            ],
            columns: [
                {
                    text: 'Nom',
                    dataIndex: 'natNom',
                    flex:4,
                    align:'left',
                    hidden: false
                },
                {
                    text: 'Initiale',
                    dataIndex: 'natInitial',
                    flex:1,
                    align:'left',
                    hidden: false
                }
            ]
        }

    ]
});