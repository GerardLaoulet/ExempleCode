Ext.define('yesno.view.main.Workspacephysique', {
    extend: 'Ext.panel.Panel',
    // extend: 'Ext.container.Container',
    xtype: 'formworkspacephysique',
    // singleton: true,
    requires: [
        'yesno.view.main.MainController'
    ],
    // controller: 'main',
    // viewModel: 'main',
    title: false,
    width: Ext.getBody().getViewSize().width,
    height: Ext.getBody().getViewSize().height,
    layout: 'vbox',
    items: [
        /*{
            xtype:'label',
            bind : 'Haaa je me suis bien connecté ! <br> Je m\'appelle {courant.perPrenom} {courant.perNom}<br>Ma nation est : {nationCourant.natNom} '
        },*/
        {
            xtype:'container',
            width:Ext.getBody().getViewSize().width,
            layout:{
                type:'hbox',
                align:'center',
                pack:'start'
            },
            items:[
                {
                   xtype: 'image',
                   width: 350,
                   height: 40,
                   region:'west',
                   src: 'resources/logoedossier.jpg'
                },
                {
                    xtype:'label',
                    width:'50%',
                    bind : '<font style="color:#17657D;font-size:15px;"><b>Bienvenue sur votre espace de travail</b></font>'
                },
                {
                    xtype:'container',
                    width:'23%',
                    margin:'0 5 0 0',
                    layout:{
                      type:'hbox',
                      align:'right',
                      pack:'end'
                    },
                    items:[
                        {
                            xtype:'label',
                            bind:'<font style="color:#17657D;font-size:13px;"><b>{courant.perSexe} : {courant.perPrenom} {courant.perNom}</b></font>'
                        }
                    ]
                },
                {
                    xtype : 'button',
                    iconCls : 'x-fa fa-cog basecolorbis',
                    tooltip:'Mon profile',
                    cls:'x-button-basecolorbis2',
                    margin:'0 5 0 0',
                    handler:'onProfile'
                },
                {
                    xtype : 'button',
                    iconCls : 'x-fa fa-power-off basecolorbis',
                    tooltip:'Déconnxion',
                    cls:'x-button-basecolorbis2',
                    margin:'0 20 0 0',
                    handler:'onDeconnecterPhysique'
                }
            ]
        },
        {
            xtype:'fieldset',
            title: false, // title or checkboxToggle creates fieldset header
            columnWidth: 0.5,
            width:'100%',
            checkboxToggle: false,
            collapsed: true, // fieldset initially collapsed
            layout:'anchor',
            // margin:'40 0 40 0',
            height:2
        },
        {
            xtype:'container',
            width:Ext.getBody().getViewSize().width,
            layout:{
                type:'hbox',
                align:'center',
                pack:'start'
            },
            items:[
                {
                    xtype: 'container',
                    layout : 'border',
                    width:'100%',
                    margin:'3 3 3 3',
                    reference:'headworkspacephysique',
                    height:680,
                    cls:'fontgris',
                    items:[
                         {
                            xtype: 'container',
                            region: 'north',
                            cls:'fontblanc',
                            margin:'0 3 0 3',
                            height: 45,
                            scrollable: true,
                            layout:{
                                type:'hbox',
                                align:'center',
                                pack:'center'
                            },
                            items:[
                                {
                                    xtype : 'button',
                                    bind: 'MES DOSSIERS (<font style="color:green;font-size:13px;">{dossiers}</font>)',
                                    reference:'btndossierphysique',
                                    itemId:'bdossierphysique',
                                    iconCls: 'x-fa fa-folder basecolor',
                                    overCls : 'x-focus-menu',
                                    focusCls:'x-focus-menu',
                                    cls:'x-button-menu-active',
                                    margin:'0 20 0 5',
                                    height:35,
                                    handler:'onDossierPhysique',
                                    listeners: {
                                        click: {
                                                element: 'el', //bind to the underlying el property on the panel
                                                fn: function(){
                                                    var requete = Ext.ComponentQuery.query('#brequetephysique')[0];
                                                    var reception = Ext.ComponentQuery.query('#breceptionphysique')[0];
                                                   

                                                    requete.removeCls('x-button-menu-active');
                                                    reception.removeCls('x-button-menu-active');                                                   

                                                    this.addCls('x-button-menu-active');
                                                }
                                            }
                                     }
                                },
                                {
                                    xtype : 'button',
                                    bind: 'MES REQUETES (<font style="color:green;font-size:13px;">{requetes}</font>)',
                                    itemId:'brequetephysique',
                                    reference:'btnrequetephysique',
                                    iconCls: 'x-fa fa-mail-reply-all basecolor',
                                    overCls : 'x-focus-menu',
                                    focusCls:'x-focus-menu',
                                    //scale:'large',
                                    cls:'x-button-menu',
                                    margin:'0 20 0 0',
                                    height:35,
                                    handler:'onRequetePhysique',
                                    listeners: {
                                        click: {
                                                element: 'el', //bind to the underlying el property on the panel
                                                fn: function(){
                                                    var dossier = Ext.ComponentQuery.query('#bdossierphysique')[0];
                                                    var reception = Ext.ComponentQuery.query('#breceptionphysique')[0];                                                    

                                                    dossier.removeCls('x-button-menu-active');
                                                    reception.removeCls('x-button-menu-active');                                                    

                                                    this.addCls('x-button-menu-active');
                                                    dossier.addCls('x-button-menu');

                                                }
                                            }
                                     }

                                },
                                {
                                    xtype : 'button',
                                    bind: 'BOITE A RECEPTION (<font style="color:red;font-size:13px;">{dossiers}</font>)',
                                    reference:'btnreceptionphysique',
                                    itemId:'breceptionphysique',
                                    iconCls: 'x-fa fa-folder-open basecolor',
                                    //scale:'large',
                                    cls:'x-button-menu',
                                    overCls : 'x-focus-menu',
                                    focusCls:'x-focus-menu',
                                    margin:'0 20 0 0',
                                    height:35,
                                    handler:'onReceptionPhysique',
                                    listeners: {
                                        click: {
                                                element: 'el', //bind to the underlying el property on the panel
                                                fn: function(){
                                                    var dossier = Ext.ComponentQuery.query('#breceptionphysique')[0];
                                                    var requete = Ext.ComponentQuery.query('#brequetephysique')[0];
                                                    

                                                    dossier.removeCls('x-button-menu-active');
                                                    requete.removeCls('x-button-menu-active');                                                

                                                    this.addCls('x-button-menu-active');
                                                    dossier.addCls('x-button-menu');
                                                }
                                            }
                                     }
                                }
                           ]
                        },
                        {
                            xtype: 'container',
                            region: 'center',
                            reference:'workspacephysique',
                            margin:'0 0 0 0',
                            scrollable: true,
                            layout:'card',
                            items:[
                                    {
                                      xtype: 'container', // ecran 0
                                      width:'100%',
                                      //height:600,
                                      layout:{
                                        type:'vbox',
                                        align:'left',
                                        pack:'top'
                                      },
                                      items:[
                                            {
                                                  xtype : 'form',
                                                  width:'100%',
                                                  height: 45,
                                                  margin:'0 3 0 3',
                                                  cls:'fondForm',
                                                  layout:{
                                                      type:'hbox',
                                                      align:'center',
                                                      pack:'center'
                                                  },
                                                  items:[
                                                        {
                                                              xtype:'textfield',
                                                              width:'50%',
                                                              height:40,
                                                              margin:'0 5 5 0',
                                                              name: 'recherchePublication',
                                                              reference: 'refrecherchepublicationphysique',
                                                              emptyText: 'Rechercher une publication',
                                                              maxLength:500,
                                                              allowBlank:false,
                                                              cls:'styled-textfield',
                                                              triggers:{
                                                              clear:{
                                                                  //cls: 'x-form-search-trigger',
                                                                  cls :'x-fa fa-search basecolor-bis',
                                                                  tooltip:'Rechercher un dossier',
                                                                  handler:'onRechercherPublication'
                                                              }
                                                            }
                                                        },
                                                        {
                                                            xtype : 'button',
                                                            reference:'btnajoutpublicationphysique',
                                                            iconCls :'x-fa fa-plus basecolor-bis',
                                                            cls:'x-button-basecolorbis',
                                                            margin:'0 0 5 5',
                                                            tooltip:'Ajouter une publication',
                                                            handler:'onAjouterPublication'
                                                         }
                                                  ]
                                            }
                                           
                                      ]
                                    },
                                    {
                                      xtype: 'container',// ecran 1
                                      html:'<center><font style="color:green;font-size:30px;"><b>ESPACE REQUETES</b></font></center>',
                                      margin:'250 0 0 0'
                                    },
                                    {
                                      xtype: 'container',// ecran 2
                                      html:'<center><font style="color:green;font-size:30px;"><b>BOITE RECEPTION</b></font></center>',
                                      margin:'250 0 0 0'
                                    },
                                    {
                                      xtype: 'container',// ecran 3
                                      html:'<center><font style="color:green;font-size:30px;"><b>ESPACE MESSAGES</b></font></center>',
                                      margin:'250 0 0 0'
                                    },
                                    {
                                      xtype: 'container',// ecran 4
                                      html:'<center><font style="color:green;font-size:30px;"><b>ESPACE PARTAGES</b></font></center>',
                                      margin:'250 0 0 0'
                                    },
                                    {
                                      xtype: 'container',// ecran 5
                                      html:'<center><font style="color:green;font-size:30px;"><b>FORMULAIRE PUBMLICATION</b></font></center>',
                                      margin:'250 0 0 0'
                                    }
                            ]
                        }
                    ]
                }
            ]
        }
    ]
});
