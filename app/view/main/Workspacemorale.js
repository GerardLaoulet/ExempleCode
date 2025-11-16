Ext.define('yesno.view.main.Workspacemorale', {
    extend: 'Ext.panel.Panel',
    // extend: 'Ext.container.Container',
    xtype: 'formworkspacemorale',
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
                    width:'55%',
                    bind : '<font style="color:#17657D;font-size:18px;"><b>: {courant.entRaisonSociale}</b></font>'
                },
                {
                    xtype:'container',
                    width:'18%',
                    margin:'0 5 0 0',
                    layout:{
                      type:'hbox',
                      align:'right',
                      pack:'end'
                    },
                    items:[
                        {
                            xtype:'label',
                            bind:'<font style="color:#17657D;font-size:13px;"><b>Bienvenue sur votre espace de travail</b></font>'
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
                    handler:'onDeconnecterMorale'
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
                pack:'center'
            },
            items:[

                {
                    xtype: 'container',
                    layout : 'border',
                    width:'100%',
                    margin:'3 3 3 3',
                    reference:'headworkspace',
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
                                    bind: 'MES DOSSIERS (<font style="color:red;font-size:13px;">{dossiers}</font>)',
                                    reference:'btndossier',
                                    itemId:'bdossier',
                                    iconCls: 'x-fa fa-folder basecolor',
                                    overCls : 'x-focus-menu',
                                    focusCls:'x-focus-menu',
                                    cls:'x-button-menu-active',
                                    margin:'0 20 0 5',
                                    height:35,
                                    handler:'onDossier',
                                    listeners: {
                                        click: {
                                                element: 'el', //bind to the underlying el property on the panel
                                                fn: function(){
                                                    var requete = Ext.ComponentQuery.query('#brequete')[0];
                                                    var circuit = Ext.ComponentQuery.query('#bcircuit')[0];
                                                    var utilisateur = Ext.ComponentQuery.query('#butilisateur')[0];
                                                    var archive = Ext.ComponentQuery.query('#barchive')[0];

                                                    requete.removeCls('x-button-menu-active');
                                                    circuit.removeCls('x-button-menu-active');
                                                    utilisateur.removeCls('x-button-menu-active');
                                                    archive.removeCls('x-button-menu-active');

                                                    this.addCls('x-button-menu-active');
                                                }
                                            }
                                     }
                                },
                                {
                                    xtype : 'button',
                                    bind: 'REQUETES (<font style="color:red;font-size:13px;">{requetes}</font>)',
                                    itemId:'brequete',
                                    reference:'btnrequete',
                                    iconCls: 'x-fa fa-mail-reply-all basecolor',
                                    overCls : 'x-focus-menu',
                                    focusCls:'x-focus-menu',
                                    //scale:'large',
                                    cls:'x-button-menu',
                                    margin:'0 20 0 0',
                                    height:35,
                                    handler:'onRequete',
                                    listeners: {
                                        click: {
                                                element: 'el', //bind to the underlying el property on the panel
                                                fn: function(){
                                                    var dossier = Ext.ComponentQuery.query('#bdossier')[0];
                                                    var circuit = Ext.ComponentQuery.query('#bcircuit')[0];
                                                    var utilisateur = Ext.ComponentQuery.query('#butilisateur')[0];
                                                    var archive = Ext.ComponentQuery.query('#barchive')[0];

                                                    dossier.removeCls('x-button-menu-active');
                                                    circuit.removeCls('x-button-menu-active');
                                                    utilisateur.removeCls('x-button-menu-active');
                                                    archive.removeCls('x-button-menu-active');

                                                    this.addCls('x-button-menu-active');
                                                    dossier.addCls('x-button-menu');

                                                }
                                            }
                                     }

                                },
                                {
                                    xtype : 'button',
                                    bind: 'MES CIRCUITS (<font style="color:green;font-size:13px;">{circuits}</font>)',
                                    reference:'btncircuit',
                                    itemId:'bcircuit',
                                    iconCls: 'x-fa fa-road basecolor',
                                    //scale:'large',
                                    cls:'x-button-menu',
                                    overCls : 'x-focus-menu',
                                    focusCls:'x-focus-menu',
                                    margin:'0 20 0 0',
                                    height:35,
                                    handler:'onCircuit',
                                    listeners: {
                                        click: {
                                                element: 'el', //bind to the underlying el property on the panel
                                                fn: function(){
                                                    var dossier = Ext.ComponentQuery.query('#bdossier')[0];
                                                    var requete = Ext.ComponentQuery.query('#brequete')[0];
                                                    var utilisateur = Ext.ComponentQuery.query('#butilisateur')[0];
                                                    var archive = Ext.ComponentQuery.query('#barchive')[0];

                                                    dossier.removeCls('x-button-menu-active');
                                                    requete.removeCls('x-button-menu-active');
                                                    utilisateur.removeCls('x-button-menu-active');
                                                    archive.removeCls('x-button-menu-active');

                                                    this.addCls('x-button-menu-active');
                                                    dossier.addCls('x-button-menu');
                                                }
                                            }
                                     }
                                },
                                {
                                    xtype : 'button',
                                    bind: 'MES UTILISATEURS (<font style="color:green;font-size:13px;">{utilisateurs}</font>)',
                                    reference:'btnutilisateur',
                                    itemId:'butilisateur',
                                    iconCls: 'x-fa fa-users  basecolor',
                                    overCls : 'x-focus-menu',
                                    focusCls:'x-focus-menu',
                                    //scale:'large',
                                    cls:'x-button-menu',
                                    margin:'0 0 0 0',
                                    height:35,
                                    handler:'onUtilisateur',
                                    listeners: {
                                        click: {
                                                element: 'el', //bind to the underlying el property on the panel
                                                fn: function(){
                                                    var dossier = Ext.ComponentQuery.query('#bdossier')[0];
                                                    var requete = Ext.ComponentQuery.query('#brequete')[0];
                                                    var circuit = Ext.ComponentQuery.query('#bcircuit')[0];
                                                    var archive = Ext.ComponentQuery.query('#barchive')[0];

                                                    dossier.removeCls('x-button-menu-active');
                                                    requete.removeCls('x-button-menu-active');
                                                    circuit.removeCls('x-button-menu-active');
                                                    archive.removeCls('x-button-menu-active');

                                                    this.addCls('x-button-menu-active');
                                                    dossier.addCls('x-button-menu');
                                                }
                                            }
                                     }
                                },
                                {
                                    xtype : 'button',
                                    bind: 'MES ARCHIVES (<font style="color:green;font-size:13px;">{dossiers}</font>)',
                                    reference:'btnarchive',
                                    itemId:'barchive',
                                    iconCls: 'x-fa fa-archive basecolor',
                                    overCls : 'x-focus-menu',
                                    focusCls:'x-focus-menu',
                                    //scale:'large',
                                    cls:'x-button-menu',
                                    margin:'0 0 0 0',
                                    height:35,
                                    handler:'onArchive',
                                    listeners: {
                                        click: {
                                                element: 'el', //bind to the underlying el property on the panel
                                                fn: function(){
                                                    var dossier = Ext.ComponentQuery.query('#bdossier')[0];
                                                    var requete = Ext.ComponentQuery.query('#brequete')[0];
                                                    var circuit = Ext.ComponentQuery.query('#bcircuit')[0];
                                                    var utilisateur = Ext.ComponentQuery.query('#butilisateur')[0];

                                                    dossier.removeCls('x-button-menu-active');
                                                    requete.removeCls('x-button-menu-active');
                                                    circuit.removeCls('x-button-menu-active');
                                                    utilisateur.removeCls('x-button-menu-active');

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
                            reference:'workspacemorale',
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
                                                              name: 'rechercheDossier',
                                                              reference: 'refrecherchepublication',
                                                              emptyText: 'Rechercher un dossier',
                                                              maxLength:500,
                                                              allowBlank:false,
                                                              cls:'styled-textfield',
                                                              triggers:{
                                                              clear:{
                                                                  //cls: 'x-form-search-trigger',
                                                                  cls :'x-fa fa-search basecolor-bis',
                                                                  tooltip:'Rechercher un dossier',
                                                                  handler:'onRechercherDossier'
                                                              }
                                                            }
                                                        },
                                                        {
                                                            xtype : 'button',
                                                            reference:'btnajoutdossier',
                                                            iconCls :'x-fa fa-plus basecolor-bis',
                                                            cls:'x-button-basecolorbis',
                                                            margin:'0 0 5 5',
                                                            tooltip:'Ajouter un dossier',
                                                            handler:'onAjouterDossier'
                                                         }
                                                  ]
                                            }
                                            // {
                                            //     xtype:'gpublication',
                                            //     //height:500,
                                            // }
                                      ]
                                    },
                                    {
                                      xtype: 'container',// ecran 1
                                      html:'<center><font style="color:green;font-size:30px;"><b>ESPACE REQUETES</b></font></center>',
                                      margin:'250 0 0 0'
                                    },
                                    {
                                        xtype:'ecircuit'
                                    },
                                    {
                                      xtype: 'container',// ecran 3
                                      html:'<center><font style="color:green;font-size:30px;"><b>ESPACE UTILISATEUR</b></font></center>',
                                      margin:'250 0 0 0'
                                    },
                                    {
                                      xtype: 'container',// ecran 4
                                      html:'<center><font style="color:green;font-size:30px;"><b>ESPACE ARCHIVE</b></font></center>',
                                      margin:'250 0 0 0'
                                    },
                                    {
                                      xtype: 'container',// ecran 5
                                      html:'<center><font style="color:green;font-size:30px;"><b>FORMULAIRE FORMULAIRE DOSSIER </b></font></center>',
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
