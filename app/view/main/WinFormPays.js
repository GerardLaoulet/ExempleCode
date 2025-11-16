Ext.define('yesno.view.main.WinFormPays', {
    extend:'Ext.window.Window',
    closeAction:'hide',
    itemId:'winformpaysId',
    singleton:true,
    alternateClassName:'WinFormPays',
    modal:true,
    controller:'main',
    viewModel:'main',

    requires:[
        'yesno.view.main.MainController',
        'yesno.view.main.MainModel',
    ],

    width: 800,
    height:630,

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
            xtype:'form',
            title:{
                 bind:'{paysCourant.natNom} ({paysCourant.natInitial})',
            },
            titleAlign:'center',
            itemId:'formpaysId',
            width:"100%",
            height:"95%",
            layout:'vbox',
            cls:'styled-textfield',
            tools: [
                {
                    xtype: 'button',
                    text:'Fermez',
                    tooltip: 'Fermez la formulaire pays',
                    cls:'x-button-bas-page',
                    handler: 'onFermerWinFormPays'
                }
            ],
            items:[
                  {
                      xtype:'container',
                      layout:{
                          type:'hbox',
                          align:'center',
                          pack:'start'
                      },
                      items:[
                          {
                            xtype: 'filefield',
                            width:500,
                            name: 'natDrapeau',
                            margin:'3 10 5 5',
                            id:'idimg',
                            itemId:'imgdrapeauId',
                            reference:'drapeauformselect',
                            msgTarget: 'side',
                            hidden:false,
                            allowBlank:true,
                            anchor: '100%',
                            emptyText: 'Parcourir ...',
                            // cls:'x-buttonProfil',
                            buttonText: 'Selectionner un drapeau',
                            listeners:{
                              change:function(input,newValue,oldValue){
                                  if(input.fileInputEl.dom.files && input.fileInputEl.dom.files[0]){
                                      let file = input.fileInputEl.dom.files[0];
                                      let reader = new FileReader();
                                      reader.onload = function(e){
                                          let img = Ext.getCmp('imagePreviewDrapeau');
                                          // img.src = e.target.result;
                                          img.setSrc(e.target.result);
                                          img.setHidden = false;
                                      }

                                      reader.readAsDataURL(file);
                                  }
                              }
                            }
                          },
                          {
                              xtype:'image',
                              name:'imgselect',
                              reference:'refdrapeaupreview',
                              width:230,
                              height:140,
                              margin:'5 0 0 10',
                              hidden:false,
                              itemId:'imgformpreviewDrapeauId',
                              // cls:'imagepreview',
                              id:'imagePreviewDrapeau',
                              //reference:'prevdrapeau',
                              src:'resources/drapeau.jpg" width="180" height="130" style="border-radius: 90px;'
                          }
                      ]
                  },
                  {
                    xtype:'container',
                    layout:{
                        type:'hbox',
                        align:'center',
                        pack:'start'
                    },
                    margin:'5 0 0 0',
                    items:[
                        {
                          xtype: 'filefield',
                          width:500,
                          name: 'natArmoirie',
                          margin:'3 10 5 5',
                          id:'idarmoirie',
                          itemId:'imgarmoirieId',
                          reference:'armoirieformselect',
                          msgTarget: 'side',
                          hidden:false,
                          allowBlank:true,
                          anchor: '100%',
                          emptyText: 'Parcourir ...',
                          // cls:'x-buttonProfil',
                          buttonText: 'Selectionner une armoirie',
                          listeners:{
                            change:function(input,newValue,oldValue){
                                if(input.fileInputEl.dom.files && input.fileInputEl.dom.files[0]){
                                    let file = input.fileInputEl.dom.files[0];
                                    let reader = new FileReader();
                                    reader.onload = function(e){
                                        let img = Ext.getCmp('imagePreviewArmoirie');
                                        // img.src = e.target.result;
                                        img.setSrc(e.target.result);
                                        img.setHidden = false;
                                    }

                                    reader.readAsDataURL(file);
                                }
                            }
                          }
                        },
                        {
                            xtype:'image',
                            name:'armoirieselect',
                            reference:'refdarmoiriepreview',
                            width:230,
                            height:140,
                            margin:'5 0 0 10',
                            hidden:false,
                            itemId:'imgformpreviewArmoirieId',
                            id:'imagePreviewArmoirie',
                            //reference:'prevarmoirie',
                            src:'resources/Armoirie.png" width="180" height="130" style="border-radius: 90px;'
                        }
                    ]
                },
                {
                    xtype:'container',
                    layout:{
                        type:'hbox',
                        align:'center',
                        pack:'start'
                    },
                    margin:'5 0 0 0',
                    items:[
                        {
                          xtype: 'filefield',
                          width:500,
                          name: 'natPlace',
                          margin:'3 10 5 5',
                          id:'idplace',
                          itemId:'imgplaceId',
                          reference:'placeformselect',
                          msgTarget: 'side',
                          hidden:false,
                          allowBlank:true,
                          anchor: '100%',
                          emptyText: 'Parcourir ...',
                          // cls:'x-buttonProfil',
                          buttonText: 'Selectionner une place',
                          listeners:{
                            change:function(input,newValue,oldValue){
                                if(input.fileInputEl.dom.files && input.fileInputEl.dom.files[0]){
                                    let file = input.fileInputEl.dom.files[0];
                                    let reader = new FileReader();
                                    reader.onload = function(e){
                                        let img = Ext.getCmp('imagePreviewPlace');
                                        // img.src = e.target.result;
                                        img.setSrc(e.target.result);
                                        img.setHidden = false;
                                    }

                                    reader.readAsDataURL(file);
                                }
                            }
                          }
                        },
                        {
                            xtype:'image',
                            name:'placeselect',
                            reference:'refplacepreview',
                            width:100,
                            height:130,
                            margin:'5 0 0 10',
                            hidden:false,
                            itemId:'imgformpreviewPlaceId',
                            id:'imagePreviewPlace',
                            src:'resources/Place.jpg" width="100" height="130" style="border-radius: 90px;'
                        }
                    ]
                },
                {
                    xtype:'container',
                    margin:'5 0 0 0',
                    width:"100%",
                    layout:{
                        type:'hbox',
                        align:'center',
                        pack:'center'
                    },
                    items:[

                        {
                            xtype: 'button',
                            margin : '6 2 5 2',
                            width: 100,
                            cls: 'x-button-basecolorbis',
                            text:'Annuler',
                            handler:'onAnnulerForm'
                        },
                        {
                            xtype: 'button',
                            margin : '6 2 0 2',
                            width: 100,
                            cls: 'x-button-basecolorbis',
                            text:'Envoyer',
                            handler:'onEnvoyerImageDrapeauArmoirie'
                        }
                    ]
                }
            ]
        }
    ]
});