Ext.define('yesno.view.main.EcranCircuit', {
    extend: 'Ext.panel.Panel',
    // extend: 'Ext.container.Container',
    xtype: 'ecircuit',
    // singleton: true,
    requires: [
        'yesno.view.main.MainController'
    ],
    // controller: 'main',
    // viewModel: 'main',
    title: false,
    width: Ext.getBody().getViewSize().width,
    height: Ext.getBody().getViewSize().height,
   layout:{
        type:'vbox',
        align:'center',
        pack:'top'
    },
    items: [
        {
            xtype:'label',
            margin:'20 0 0 0',
            bind:'{message}'
        },
        {
          xtype : 'button',
          text:'Ajouter un nouveau circuit',
          reference:'refbtnajoutercircuit',
          width:350,
          scale:'large',
          iconCls : 'x-fa fa-plus colorgrisfonce',
          cls:'x-button-basecolorbis',
          margin:'10 8 0 0',
          handler:'onAjouterNouveauCircuit',
          hidden:false
        },
        {
          xtype : 'button',
          text:'Retour',
          reference:'refbtnretourgridcircuitId',
          width:150,
          scale:'large',
          iconCls : 'x-fa fa-home colorgrisfonce',
          cls:'x-button-basecolorbis',
          margin:'10 8 0 0',
          handler:'onRetourGridCircuit',
          hidden:true
        },
        {
            xtype: 'container',
            width:'50%',
            height:'100%',
            //region: 'center',
            reference:'ecrancircuit',
            margin:'0 0 0 0',
            scrollable: true,
            layout:'card',
            items:[
                {
                  xtype:'gcircuit', // ecran 0
                  margin:'10 0 0 0'
                },
                {
                  xtype:'formcircuit', // ecran 1
                  margin:'10 0 0 0'
                }
            ]
        }
    ]
 });