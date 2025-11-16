Ext.define('yesno.view.main.Accueil', {
    extend: 'Ext.panel.Panel',
    // extend: 'Ext.container.Container',
    xtype: 'formaccueil',
    // singleton: true,
    requires: [
        'yesno.view.main.MainController'
    ],
    // controller: 'main',
    // viewModel: 'main',
    title: false,
    width: Ext.getBody().getViewSize().width,
    height: Ext.getBody().getViewSize().height,
    layout: 'border',
    items: [
        {
           xtype: 'container',
           layout:{
               type:'border',
               align:'center',
               pack:'center'
           },
           region :'north',
           margin : '0 3 3 3',
           height:'7%',
           cls:'formfond',
           items:[

               // {
               //     xtype: 'image',
               //     width: 350,
               //     height: 30,
               //     region:'west',
               //     src: 'resources/logoedossier.jpg'
               // },
               // {
               //    xtype : 'label',
               //    height: 20,
               //    width:'50%',
               //    margin : '3 3 3 3',
               //    //html:'<center><font style="color:#17657D;font-size:20px;">Un peuple, une page</font></center>',
               //    region:'west'
               // },
               {
                  xtype : 'form',
                  width:'45%',
                  height: 35,
                  cls:'loginContainer',
                  region:'east',
                  layout:{
                      type:'hbox',
                      align:'center',
                      pack:'end'
                  },
                  items:[
                      {
                          xtype:'textfield',
                          inputType: 'email',
                          width:265,
                          height:35,
                          margin:'0 5 0 5',
                          name: 'email',
                          reference: 'refemailconnect',
                          emptyText: 'E-mail',
                          maxLength:250,
                          minLength:6,
                          allowBlank:false,
                          value:localStorage.getItem('email'),
                          cls:'styled-textfield'
                      },
                      {
                          xtype:'textfield',
                         width:265,
                          //itemId: 'mdp1Id',                                                                                                                                                            width:'33%',
                          height:35,
                          name: 'edmotdepasse',
                          inputType: 'password',
                          maxLength:250,
                          minLength:6,
                          reference: 'refmodepasse',
                          emptyText: 'Password',
                          margin:'0 5 0 0',
                          allowBlank:false,
                          value:localStorage.getItem('mdp'),
                          cls:'styled-textfield'
                      },
                      {
                          xtype : 'button',
                          //text: 'CONNEXION',
                          tooltip:'To remember',
                          itemId:'btnremenberId',
                          reference:'btnremenber',
                          iconCls : 'x-fa fa-save basecolorbis',
                          cls:'x-button-basecolorbis',
                          margin:'0 3 0 0',
                          hidden:false,
                          handler:'onRemenber'
                      },
                      {
                          xtype:'label',
                          //width:20,
                          margin:'0 0 0 0',
                          reference:'barlabel',
                          html:'<center><font color="#000000">|</font></center>'
                      },
                      {
                          xtype : 'button',
                          //text: 'CONNEXION',
                          tooltip:'Connexion',
                          itemId:'btnconnexionId',
                          reference:'btnconnexion',
                          iconCls : 'x-fa fa-unlock basecolorbis',
                          cls:'x-button-basecolorbis',
                          margin:'0 3 0 3',
                          handler:'onConnecter'
                      },
                      {
                          xtype:'label',
                          //width:20,
                          margin:'0 0 0 0',
                          reference:'barlabel',
                          html:'<center><font color="#000000">|</font></center>'
                      },
                      {
                        xtype : 'button',
                       // text: 'INSCRIPTION',
                        tooltip:'Inscription',
                        itemId:'btninscriptionId',
                        reference:'btninscription',
                        iconCls :'x-fa fa-file-text-o basecolor-bis',
                        cls:'x-button-basecolorbis',
                        margin:'0 5 0 3',
                        handler:'onFormInscription'
                     }
                  ]
               }
           ]
        },
        {
            xtype: 'container',
            layout:{
                type:'card',
                align:'center',
                pack:'center'
            },
            region :'center',
            reference:'espacetravail',
            itemId:'espacetravailId',
            margin : '0 3 3 3',
            width:'100%',
            height:600,
            cls:'fontblanc',
            items:[
                {
                    reference:'ecran1',
                    xtype:'container',
                    height:600,
                    layout:{
                        type:'vbox',
                        align:'center',
                        pack:'start'
                    },
                    items:[
                        // {
                        //     xtype:'label',
                        //     margin:'0 0 20 0',
                        //     html:'<center><font style="color:#17657D;font-size:25px;">Rechercher et Suivre vos dossiers en ligne !</font></center>',
                        // },
                        {
                           xtype: 'image',
                           width: 175,
                           height: 175,
                           region:'west',
                           margin:'10 0 10 0',
                           src: 'resources/logoyesno.png'
                        },
                        {
                          xtype:'container',
                          reference:'ecran1',
                          width:710,
                          height:500,
                          layout:{
                            type:'vbox',
                            align:'center',
                            pack:'center'
                          },
                          items:[
                            {
                              xtype:'container',
                              height: 50,                              
                              layout:{
                                type:'hbox',
                                align:'center',
                                pack:'center'
                              },
                              items:[

                                    {
                                      xtype : 'button',
                                      text: 'Simple Text',
                                      reference:'btninscrisimple',
                                      itemId:'bsimple',
                                      iconCls: 'x-fa fa-file-text-o basecolor',
                                      overCls : 'x-focus-menu',
                                      focusCls:'x-focus-menu',
                                      cls:'x-button-menu-active',
                                      margin:'0 20 0 5',
                                      height:35,
                                      handler:'onSimple',
                                      listeners: {
                                      click: {
                                        element: 'el', //bind to the underlying el property on the panel
                                        fn: function(){
                                          var double = Ext.ComponentQuery.query('#bdouble')[0];   
                                          var simple = Ext.ComponentQuery.query('#bsimple')[0];
                                          var doubleimage = Ext.ComponentQuery.query('#bdoubleimage')[0];                                         

                                          double.removeCls('x-button-menu-active'); 
                                          simple.removeCls('x-button-menu-active'); 
                                          doubleimage.removeCls('x-button-menu-active');                                     
                                          this.addCls('x-button-menu-active');
                                        }
                                        }
                                       }
                                    },
                                    {
                                      xtype : 'button',
                                      text: 'Double Text',
                                      itemId:'bdouble',
                                      reference:'btndouble',
                                      iconCls: 'x-fa fa-th-large basecolor',
                                      overCls : 'x-focus-menu',
                                      focusCls:'x-focus-menu',
                                      cls:'x-button-menu',
                                      margin:'0 20 0 0',
                                      height:35,
                                      handler:'onDouble',
                                      listeners: {
                                      click: {
                                        element: 'el', //bind to the underlying el property on the panel
                                        fn: function(){
                                          var simple = Ext.ComponentQuery.query('#bsimple')[0];
                                          var simpleimage = Ext.ComponentQuery.query('#bsimpleimage')[0];
                                          var doubleimage = Ext.ComponentQuery.query('#bdoubleimage')[0];
                                          
                                          simple.removeCls('x-button-menu-active'); 
                                          simpleimage.removeCls('x-button-menu-active');  
                                          doubleimage.removeCls('x-button-menu-active');              

                                          this.addCls('x-button-menu-active');
                                          simple.addCls('x-button-menu');
                                        }
                                        }
                                       }
                                    },
                                    {
                                      xtype : 'button',
                                      text: 'Simple Image',
                                      reference:'btninscrisimpleimage',
                                      itemId:'bsimpleimage',
                                      iconCls: 'x-fa fa-camera basecolor',
                                      overCls : 'x-focus-menu',
                                      focusCls:'x-focus-menu',
                                      cls:'x-button-menu',
                                      margin:'0 20 0 5',
                                      height:35,
                                      handler:'onSimpleImage',
                                      listeners: {
                                      click: {
                                        element: 'el', //bind to the underlying el property on the panel
                                        fn: function(){
                                          var simple = Ext.ComponentQuery.query('#bsimple')[0];
                                          var double = Ext.ComponentQuery.query('#bdouble')[0];  
                                          var doubleimage = Ext.ComponentQuery.query('#bdoubleimage')[0];                                        

                                          double.removeCls('x-button-menu-active');    
                                          simple.removeCls('x-button-menu-active');  
                                          doubleimage.removeCls('x-button-menu-active');       
                                          this.addCls('x-button-menu-active');
                                          simple.addCls('x-button-menu');
                                        }
                                        }
                                       }
                                    },
                                    {
                                      xtype : 'button',
                                      text: 'Double Image',
                                      itemId:'bdoubleimage',
                                      reference:'btndoubleimage',
                                      iconCls: 'x-fa fa-image basecolor',
                                      overCls : 'x-focus-menu',
                                      focusCls:'x-focus-menu',
                                      cls:'x-button-menu',
                                      margin:'0 20 0 0',
                                      height:35,
                                      handler:'onDoubleImage',
                                      listeners: {
                                      click: {
                                        element: 'el', //bind to the underlying el property on the panel
                                        fn: function(){
                                          var simple = Ext.ComponentQuery.query('#bsimple')[0];
                                          var simpleimage = Ext.ComponentQuery.query('#bsimpleimage')[0];
                                          var double = Ext.ComponentQuery.query('#bdouble')[0];
                                          simple.removeCls('x-button-menu-active');
                                          double.removeCls('x-button-menu-active');   
                                          simpleimage.removeCls('x-button-menu-active');                

                                          this.addCls('x-button-menu-active');
                                          simple.addCls('x-button-menu');
                                        }
                                        }
                                       }

                                    }
                                ]
                                },                      
                                {
                                  xtype: 'container',
                                  region: 'center',
                                  reference:'esapcepublication',
                                  margin:'0 0 0 0',
                                  scrollable: true,
                                  layout:'card',
                                  height: 500, 
                                  items:[
                                    {
                                      xtype : 'form', // ecran 1
                                      margin:'35 0 0 0',
                                      height: 250,                            
                                      items:[
                                        {
                                          xtype:'textareafield',
                                          width:710,
                                          height: 50,  
                                          margin:'0 5 5 0',
                                          name: 'pubLib',
                                          reference: 'libellepublication',
                                          emptyText: 'Enter your text here and share ... ',
                                          maxLength:700,
                                          allowBlank:false,
                                          cls:'styled-textfield'
                                        },
                                        {
                                          xtype:'container',
                                          width:710,
                                          layout:{
                                            type:'hbox',
                                            align:'center',
                                            pack:'center'
                                        },
                                        items:[
                                          {
                                            xtype : 'button',
                                            text:'Facebook',
                                            scale:'large',
                                            iconCls : 'x-fa fa-facebook-official basecolorbis',
                                            cls:'x-button-basecolorbis2',
                                            margin:'0 0 0 0',
                                            handler:'onFacebook'
                                          },
                                          {
                                            xtype : 'button',
                                            text:'Linkedin',
                                            scale:'large',
                                            iconCls : 'x-fa fa-linkedin basecolorbis',
                                            cls:'x-button-basecolorbis2',
                                            margin:'0 0 0 0',
                                            handler:'onLinkedin'
                                          },
                                          {
                                            xtype : 'button',
                                            text: 'Whatsapp',
                                            scale:'large',
                                            iconCls : 'x-fa fa-whatsapp basecolorbis',
                                            cls:'x-button-basecolorbis2',
                                            margin:'0 0 0 0',
                                            handler:'onWhatsapp'
                                          },
                                          {
                                            xtype : 'button',
                                            text: 'Instagram',
                                            scale:'large',
                                            iconCls : 'x-fa fa-instagram basecolorbis',
                                            cls:'x-button-basecolorbis2',
                                            margin:'0 0 0 0',
                                            handler:'onInstagram'
                                          },
                                          {
                                            xtype : 'button',
                                            text: 'X Twitter',
                                            scale:'large',
                                            iconCls : 'x-fa fa-twitter basecolorbis',
                                            cls:'x-button-basecolorbis2',
                                            margin:'0 10 0 0',
                                            handler:'onXTwitter'
                                          }
                                        ]
                                        }                               
                                      ]
                                    },
                                    {
                                      xtype : 'form', // ecran 2
                                      height: 500,                            
                                      items:[
                                        {
                                          xtype:'container',
                                          height: 120, 
                                          margin:'0 0 0 0',
                                          layout:{
                                            type:'hbox',
                                            align:'center',
                                            pack:'start'
                                          },
                                          items:[
                                            {
                                              xtype:'textareafield',
                                              width:350,
                                              height: 50,  
                                              margin:'0 5 5 0',
                                              name: 'pubDouble1',
                                              reference: 'libellepublication',
                                              emptyText: 'Enter first text here ... ',
                                              maxLength:700,
                                              allowBlank:false,
                                              cls:'styled-textfield'
                                            },
                                            {
                                              xtype:'textareafield',
                                              width:350,
                                              height: 50,  
                                              margin:'0 5 5 5',
                                              name: 'pubDouble2',
                                              reference: 'libellepublication',
                                              emptyText: 'Enter secand text here ... ',
                                              maxLength:700,
                                              allowBlank:false,
                                              cls:'styled-textfield'
                                            }
                                          ]                                          
                                        },
                                        {
                                        xtype:'container',
                                        width:710,
                                        layout:{
                                          type:'hbox',
                                          align:'center',
                                          pack:'center'
                                        },
                                        items:[
                                          {
                                            xtype : 'button',
                                            text:'Facebook',
                                            scale:'large',
                                            iconCls : 'x-fa fa-facebook-official basecolorbis',
                                            cls:'x-button-basecolorbis2',
                                            margin:'0 0 0 0',
                                            handler:'onFacebook'
                                          },
                                          {
                                            xtype : 'button',
                                            text:'Linkedin',
                                            scale:'large',
                                            iconCls : 'x-fa fa-linkedin basecolorbis',
                                            cls:'x-button-basecolorbis2',
                                            margin:'0 0 0 0',
                                            handler:'onLinkedin'
                                          },
                                          {
                                            xtype : 'button',
                                            text: 'Whatsapp',
                                            scale:'large',
                                            iconCls : 'x-fa fa-whatsapp basecolorbis',
                                            cls:'x-button-basecolorbis2',
                                            margin:'0 0 0 0',
                                            handler:'onWhatsapp'
                                          },
                                          {
                                            xtype : 'button',
                                            text: 'Instagram',
                                            scale:'large',
                                            iconCls : 'x-fa fa-instagram basecolorbis',
                                            cls:'x-button-basecolorbis2',
                                            margin:'0 0 0 0',
                                            handler:'onInstagram'
                                          },
                                          {
                                            xtype : 'button',
                                            text: 'X Twitter',
                                            scale:'large',
                                            iconCls : 'x-fa fa-twitter basecolorbis',
                                            cls:'x-button-basecolorbis2',
                                            margin:'0 0 0 0',
                                            handler:'onXTwitter'
                                          }
                                        ]
                                        }                               
                                      ]
                                    },
                                    {
                                        xtype:'container', // ecran 3
                                        width:715,
                                        height:500,
                                        layout:{
                                          type:'vbox',
                                          align:'center',
                                          pack:'start'
                                        },
                                        items:[
                                            {
                                              xtype:'container',
                                              layout:{
                                                type:'hbox',
                                                align:'center',
                                                pack:'center'
                                              },
                                              items:[
                                                {
                                                   xtype: 'image',
                                                   width: 200,
                                                   height: 170,
                                                   region:'west',
                                                   margin:'0 0 5 0',
                                                   src: 'resources/appareilphoto.png',
                                                   listeners: {
                                                      click: {
                                                        element: 'el', //bind to the underlying el property on the panel
                                                        fn: function(){
                                                          alert('Lancer la camera');
                                                          }
                                                      }
                                                    },
                                                    triggers:{
                                                      clear:{
                                                        cls: 'x-form-search-trigger',
                                                        handler:'onChercherDeponsant'
                                                      }
                                                    }
                                                },
                                                {
                                                  xtype:'container',
                                                  layout:{
                                                    type:'vbox',
                                                    align:'left',
                                                    pack:'center'
                                                  },
                                                  items:[

                                                      {
                                                        xtype : 'button',
                                                        text:'Click to take',
                                                        textAlign:'center',
                                                        iconCls: 'x-fa fa-camera basecolor',
                                                        overCls : 'x-focus-menu',
                                                        focusCls:'x-focus-menu',
                                                        cls:'x-button-menu',
                                                        margin:'0 10 0 5',
                                                        height:35,
                                                        handler:'onCamera'
                                                      },
                                                      {
                                                        xtype : 'button',
                                                        text:'Click to search',
                                                        textAlign:'center',
                                                        iconCls: 'x-fa fa-photo basecolor',
                                                        overCls : 'x-focus-menu',
                                                        focusCls:'x-focus-menu',
                                                        cls:'x-button-menu',
                                                        margin:'0 10 0 5',
                                                        height:35,
                                                        handler:'onPhoto'
                                                      }
                                                  ]
                                                }
                                              ]
                                            },
                                            {
                                              xtype:'textareafield',
                                              width:705,
                                              height: 50,  
                                              margin:'0 5 15 0',
                                              name: 'pubLib',
                                              reference: 'libellepublicationsimpleimage',
                                              emptyText: 'Enter your text here and share ... ',
                                              maxLength:350,
                                              allowBlank:false,
                                              cls:'styled-textfield'
                                            },
                                            {
                                              xtype:'container',
                                              margin:'20 0 0 0',
                                              width:710,
                                              height:50,
                                              layout:{
                                                type:'hbox',
                                                align:'center',
                                                pack:'center'
                                              },
                                            items:[
                                              {
                                                xtype : 'button',
                                                text:'Facebook',
                                                scale:'large',
                                                iconCls : 'x-fa fa-facebook-official basecolorbis',
                                                cls:'x-button-basecolorbis2',
                                                margin:'0 0 0 0',
                                                handler:'onFacebook'
                                              },
                                              {
                                                xtype : 'button',
                                                text:'Linkedin',
                                                scale:'large',
                                                iconCls : 'x-fa fa-linkedin basecolorbis',
                                                cls:'x-button-basecolorbis2',
                                                margin:'0 0 0 0',
                                                handler:'onLinkedin'
                                              },
                                              {
                                                xtype : 'button',
                                                text: 'Whatsapp',
                                                scale:'large',
                                                iconCls : 'x-fa fa-whatsapp basecolorbis',
                                                cls:'x-button-basecolorbis2',
                                                margin:'0 0 0 0',
                                                handler:'onWhatsapp'
                                              },
                                              {
                                                xtype : 'button',
                                                text: 'Instagram',
                                                scale:'large',
                                                iconCls : 'x-fa fa-instagram basecolorbis',
                                                cls:'x-button-basecolorbis2',
                                                margin:'0 0 0 0',
                                                handler:'onInstagram'
                                              },
                                              {
                                                xtype : 'button',
                                                text: 'X Twitter',
                                                scale:'large',
                                                iconCls : 'x-fa fa-twitter basecolorbis',
                                                cls:'x-button-basecolorbis2',
                                                margin:'0 10 0 0',
                                                handler:'onXTwitter'
                                              }
                                            ]
                                          }
                                        ]
                                    },
                                    {
                                        xtype:'container', // ecran 4
                                        width:715,
                                        height:500,
                                        layout:{
                                          type:'vbox',
                                          align:'center',
                                          pack:'start'
                                        },
                                        items:[
                                            {
                                              xtype:'container',
                                              layout:{
                                                type:'hbox',
                                                align:'center',
                                                pack:'center'
                                              },
                                              items:[
                                                
                                                {
                                                    xtype:'container',
                                                    layout:{
                                                      type:'vbox',
                                                      align:'center',
                                                      pack:'center'
                                                    },
                                                    items:[
                                                        {
                                                           xtype: 'image',
                                                           width: 200,
                                                           height: 170,
                                                           region:'west',
                                                           margin:'0 0 0 0',
                                                           src: 'resources/appareilphoto.png'
                                                        },
                                                        {
                                                          xtype : 'button',
                                                          text:'Click to take',
                                                          textAlign:'center',
                                                          iconCls: 'x-fa fa-camera basecolor',
                                                          overCls : 'x-focus-menu',
                                                          focusCls:'x-focus-menu',
                                                          cls:'x-button-menu',
                                                          margin:'0 0 10 0',
                                                          height:25,
                                                          handler:'onCamera'
                                                        }
                                                    ]
                                                  },
                                                  {
                                                    xtype:'container',
                                                    layout:{
                                                      type:'vbox',
                                                      align:'center',
                                                      pack:'center'
                                                    },
                                                    items:[
                                                        {
                                                           xtype: 'image',
                                                           width: 220,
                                                           height: 165,
                                                           region:'west',
                                                           margin:'0 0 0 0',
                                                           src: 'resources/appareilphoto2.jpg'
                                                        },
                                                        {
                                                          xtype : 'button',
                                                          text:'Click to take',
                                                          textAlign:'center',
                                                          iconCls: 'x-fa fa-camera basecolor',
                                                          overCls : 'x-focus-menu',
                                                          focusCls:'x-focus-menu',
                                                          cls:'x-button-menu',
                                                          margin:'0 0 10 0',
                                                          height:25,
                                                          handler:'onCamera'
                                                        }
                                                    ]
                                                  }
                                              ]
                                            },
                                            
                                            {
                                              xtype:'textareafield',
                                              width:705,
                                              height: 50,  
                                              margin:'0 5 15 0',
                                              name: 'pubLib',
                                              reference: 'libellepublicationdoubleimage',
                                              emptyText: 'Enter your text here and share ... ',
                                              maxLength:350,
                                              allowBlank:false,
                                              cls:'styled-textfield'
                                            },
                                            {
                                              xtype:'container',
                                              margin:'20 0 0 0',
                                              width:710,
                                              height:50,
                                              layout:{
                                                type:'hbox',
                                                align:'center',
                                                pack:'center'
                                              },
                                            items:[
                                              {
                                                xtype : 'button',
                                                text:'Facebook',
                                                scale:'large',
                                                iconCls : 'x-fa fa-facebook-official basecolorbis',
                                                cls:'x-button-basecolorbis2',
                                                margin:'0 0 0 0',
                                                handler:'onFacebook'
                                              },
                                              {
                                                xtype : 'button',
                                                text:'Linkedin',
                                                scale:'large',
                                                iconCls : 'x-fa fa-linkedin basecolorbis',
                                                cls:'x-button-basecolorbis2',
                                                margin:'0 0 0 0',
                                                handler:'onLinkedin'
                                              },
                                              {
                                                xtype : 'button',
                                                text: 'Whatsapp',
                                                scale:'large',
                                                iconCls : 'x-fa fa-whatsapp basecolorbis',
                                                cls:'x-button-basecolorbis2',
                                                margin:'0 0 0 0',
                                                handler:'onWhatsapp'
                                              },
                                              {
                                                xtype : 'button',
                                                text: 'Instagram',
                                                scale:'large',
                                                iconCls : 'x-fa fa-instagram basecolorbis',
                                                cls:'x-button-basecolorbis2',
                                                margin:'0 0 0 0',
                                                handler:'onInstagram'
                                              },
                                              {
                                                xtype : 'button',
                                                text: 'X Twitter',
                                                scale:'large',
                                                iconCls : 'x-fa fa-twitter basecolorbis',
                                                cls:'x-button-basecolorbis2',
                                                margin:'0 10 0 0',
                                                handler:'onXTwitter'
                                              }
                                            ]
                                          }
                                        ]
                                    }          
                                  ]
                                }
                          ]
                        }                       
                    ]
                },
                {
                    reference:'ecran2',
                    xtype:'container',
                    layout:{
                        type:'vbox',
                        align:'center',
                        pack:'center'
                    },
                    items:[
                        {
                          xtype: 'container',
                          layout:{
                            type:'vbox',
                            align:'center',
                            pack:'center'
                          },
                          width:'99%',
                          margin:'3 15 3 3',
                          reference:'headinscription',
                          height:540,
                          cls:'fontblanc',
                          items:[
                             {
                              xtype: 'container',
                              //region: 'north',
                              width:'30%',
                              cls:'fontblanc',
                              margin:'0 3 0 3',
                              height: 45,
                              scrollable: true,
                              items:[
                                {
                                  xtype : 'button',
                                  text: 'Entrepise/Organisation',
                                  reference:'btninscrimorale',
                                  itemId:'bmorale',
                                  iconCls: 'x-fa fa-home basecolor',
                                  overCls : 'x-focus-menu',
                                  focusCls:'x-focus-menu',
                                  cls:'x-button-menu-active',
                                  margin:'0 20 0 5',
                                  height:35,
                                  handler:'onMorale',
                                  listeners: {
                                    click: {
                                        element: 'el', //bind to the underlying el property on the panel
                                        fn: function(){
                                          var physique = Ext.ComponentQuery.query('#bphysique')[0];                                          

                                          physique.removeCls('x-button-menu-active');             
                                          this.addCls('x-button-menu-active');
                                        }
                                      }
                                   }
                                },
                                {
                                  xtype : 'button',
                                  text: 'Personne physique',
                                  itemId:'bphysique',
                                  reference:'btnphysique',
                                  iconCls: 'x-fa fa-user basecolor',
                                  overCls : 'x-focus-menu',
                                  focusCls:'x-focus-menu',
                                  cls:'x-button-menu',
                                  margin:'0 20 0 0',
                                  height:35,
                                  handler:'onPhysique',
                                  listeners: {
                                    click: {
                                        element: 'el', //bind to the underlying el property on the panel
                                        fn: function(){
                                          var morale = Ext.ComponentQuery.query('#bmorale')[0];
                                          
                                          morale.removeCls('x-button-menu-active');                 

                                          this.addCls('x-button-menu-active');
                                          morale.addCls('x-button-menu');
                                        }
                                      }
                                   }

                                }

                               ]
                            },
                            {
                              xtype: 'container',
                              region: 'center',
                              reference:'esapceinscription',
                              margin:'0 0 0 0',
                              scrollable: true,
                              layout:'card',
                              items:[
                                  {
                                      xtype : 'form', // ecran 0
                                      height: 450,
                                      reference:'forminscritpion',
                                      cls:'fondForm',
                                      region:'east',
                                      layout:{
                                        type:'vbox',
                                        align:'center',
                                        pack:'end'
                                      },
                                      items:[
                                        {
                                           xtype : 'button',
                                           text:'Retour',
                                           width:250,
                                           scale:'large',
                                           iconCls : 'x-fa fa-home colorgrisfonce',
                                           cls:'x-button-bas-page',
                                           margin:'0 8 20 0',
                                           handler:'onRetourAccueil'
                                        },                                        
                                        {
                                          xtype:'textareafield',
                                          width:500,
                                          margin:'0 5 5 0',
                                          name: 'entRaisonSociale',
                                          reference: 'refraisonsociale',
                                          emptyText: 'Nom de votre entité : ',
                                          maxLength:500,
                                          allowBlank:false,
                                          cls:'styled-textfield'
                                        },
                                        {
                                          xtype:'container',
                                          width:'99%',
                                          height:40,
                                          layout:'hbox',
                                          margin:'0 0 5 0',
                                          items:[
                                            {
                                              xtype:'textfield',
                                              width:'30%',
                                              height:40,
                                              margin:'0 5 0 0',
                                              name: 'entSigle',
                                              reference: 'refsigle',
                                              emptyText: 'Sigle',
                                              maxLength:250,
                                              allowBlank:false,
                                              cls:'styled-textfield'
                                            },
                                            {
                                              xtype:'textfield',
                                              name: 'entEmail',
                                              inputType: 'email',
                                              width:'69%',
                                              height:40,
                                              margin:'0 0 5 0',
                                              reference: 'refentemail',
                                              emptyText: 'E-mail',
                                              cls:'styled-textfield',
                                              allowBlank:false
                                            },
                                          ]
                                        },  
                                        {
                                          xtype:'textareafield',
                                          name:'entDecription',
                                          width:'99%',
                                          emptyText:'Décrire votre entité',
                                          cls:'styled-textfield',
                                          margin:'0 0 5 0',
                                          allowBlank:true
                                        },                
                                        {
                                          xtype:'container',
                                          width:'99%',
                                          height:40,
                                          margin:'0 0 5 0',
                                          layout:{
                                            type:'hbox',
                                            align:'left',
                                            pack:'start'
                                          },
                                          items:[

                                            {
                                              xtype: 'textfield',
                                              width:'21%',
                                              height:40,
                                              margin:'0 5 0 0',                     
                                              allowBlank:false,
                                              editable:true,
                                              name:'entIndicatif',
                                              emptyText:'Indicatif', 
                                              cls:'styled-textfield'                    
                                            },
                                            {
                                              xtype:'numberfield',
                                              name: 'entTelephone',
                                              itemId:'enttelephoneId',
                                              minValue:9999999,
                                              maxValue:99999999999999,
                                              width:'39%',
                                              height:40,
                                              margin:'0 5 5 0',
                                              cls:'styled-textfield',
                                              reference: 'enttelphone',
                                              emptyText: 'Téléphone',
                                              allowBlank:false
                                            },
                                            {
                                            xtype:'numberfield',
                                            name: 'entTelephone2',
                                            itemId:'enttelephone2Id',
                                            minValue:9999999,
                                            maxValue:99999999999999,
                                            width:'39%',
                                            height:40,
                                            margin:'0 0 5 0',
                                            cls:'styled-textfield',
                                            reference: 'refenttelphone2',
                                            emptyText: 'Confirmer téléphone',
                                            allowBlank:false
                                           }
                                          ]
                                        },
                                        {
                                          xtype:'container',
                                          width:'99%',
                                          margin:'0 0 5 0',
                                          height:40,
                                          layout:{
                                          type:'hbox',
                                          align:'left',
                                          pack:'start'
                                          },
                                          items:[
                                            {
                                              xtype:'textfield',
                                              width:'39%',
                                              itemId: 'entitemdp1d',                                                                                                                                                            width:'33%',
                                              height:40,
                                              name: 'entMotDePasse',
                                              inputType: 'password',
                                              maxLength:250,
                                              minLength:6,
                                              reference: 'refentmotdepasse1',
                                              emptyText: 'Mode de passe',
                                              margin:'0 5 0 0',
                                              allowBlank:false,
                                              cls:'styled-textfield',
                                              triggers:{
                                                clear:{
                                                  //cls: 'fa_home',
                                                  cls :'x-fa fa-eye basecolor-bis',
                                                  tooltip:'Afficher le mot de passe',
                                                  handler:'onAfficherEntMotdepasse'
                                                }
                                              },
                                              hidden:false
                                            },
                                            {
                                              xtype:'textfield',
                                              width:'39%',
                                              itemId: 'entitemdp1dbis',                                                                                                                                                            width:'33%',
                                              height:40,
                                              name: 'entMotDePassebis',
                                              inputType: 'text',
                                              maxLength:250,
                                              minLength:6,
                                              reference: 'refentmotdepasse1bis',
                                              emptyText: 'Mode de passe',
                                              margin:'0 5 0 0',
                                              allowBlank:true,
                                              cls:'styled-textfield',
                                              triggers:{
                                                clear:{
                                                  //cls: 'fa_home',
                                                  cls :'x-fa fa-eye basecolor-bis',
                                                  tooltip:'Afficher le mot de passe',
                                                  handler:'onAfficherEntMotdepassebis'
                                                }
                                              },
                                              hidden:true
                                            },
                                            {
                                              xtype:'textfield',
                                              width:'39%',
                                              itemId: 'entitemdp2d',                                                                                                                                                                width:'33%',
                                              height:40,
                                              name: 'entMotDePasse2',
                                              inputType: 'password',
                                              maxLength:250,
                                              minLength:6,
                                              reference: 'refentmotdepasse2',
                                              emptyText: 'Mode de passe',
                                              allowBlank:false,
                                              cls:'styled-textfield',
                                              triggers:{
                                              clear:{
                                                cls :'x-fa fa-eye basecolor-bis',
                                                tooltip:'Afficher le mot de passe',
                                                handler:'onAfficherEntMotdepasse2'
                                              }
                                             },
                                             hidden:false
                                            },
                                            {
                                              xtype:'textfield',
                                              width:'39%',
                                              itemId: 'entitemdp2dbis',                                                                                                                                                                width:'33%',
                                              height:40,
                                              name: 'entMotDePasse2bis',
                                              inputType: 'text',
                                              maxLength:250,
                                              minLength:6,
                                              reference: 'refentmotdepasse2bis',
                                              emptyText: 'Mode de passe',
                                              allowBlank:true,
                                              cls:'styled-textfield',
                                              triggers:{
                                                clear:{
                                                  cls :'x-fa fa-eye basecolor-bis',
                                                  tooltip:'Afficher le mot de passe',
                                                  handler:'onAfficherEntMotdepasse2bis'
                                                }
                                               },
                                               hidden:true
                                            }
                                          ]
                                        },
                                        {
                                          xtype:'container',
                                          width:'99%',
                                          height:45,
                                          layout:{
                                            type:'hbox',
                                            align:'center',
                                            pack:'center'
                                          },
                                          items:[
                                            {
                                              xtype : 'button',
                                              text:'Annuler',
                                              width:150,
                                              scale:'large',
                                              iconCls : 'x-fa fa-remove colorgrisfonce',
                                              cls:'x-button-bas-page',
                                              margin:'0 8 0 0',
                                              handler:'onAnnulerForm'
                                            },
                                            {
                                              xtype : 'button',
                                              text:'Envoyer',
                                              width:150,
                                              scale:'large',
                                              iconCls : 'x-fa fa-check colorgrisfonce',
                                              cls:'x-button-bas-page',
                                              margin:'0 0 0 0',
                                              handler:'onInscriptionMorale'
                                            }
                                          ]
                                        }

                                      ]
                                   },
                                   {
                                      xtype : 'form', // ecran 1
                                      height: 450,
                                      reference:'forminscritpionphysique',
                                      cls:'fondForm',
                                      region:'east',
                                      layout:{
                                        type:'vbox',
                                        align:'center',
                                        pack:'end'
                                      },
                                      items:[
                                        {
                                           xtype : 'button',
                                           text:'Retour',
                                           width:250,
                                           scale:'large',
                                           iconCls : 'x-fa fa-home colorgrisfonce',
                                           cls:'x-button-bas-page',
                                           margin:'0 8 20 0',
                                           handler:'onRetourAccueil'
                                         },                                    
                                        {
                                            xtype:'textfield',
                                            width:500,
                                            height:40,
                                            margin:'0 5 5 0',
                                            name: 'perNom',
                                            reference: 'refNompersonne',
                                            emptyText: 'Nom',
                                            maxLength:250,
                                            allowBlank:false,
                                            cls:'styled-textfield'
                                          },
                                          {
                                            xtype:'textfield',
                                            width:500,
                                            height:40,
                                            margin:'0 5 5 0',
                                            name: 'perPrenom',
                                            maxLength:250,
                                            reference: 'refPrenompersonne',
                                            emptyText: 'Prénom',
                                            allowBlank:false,
                                            cls:'styled-textfield'
                                        },
                                        {
                                          xtype:'container',
                                          width:'99%',
                                          height:40,
                                          margin:'0 0 5 0',
                                          layout:{
                                            type:'hbox',
                                            align:'left',
                                            pack:'start'
                                          },
                                          items:[
                                             {
                                               xtype: 'radiogroup',
                                               name: 'choixsexe',
                                               width:"50%",
                                               height:40,
                                               margin:'0 10 0 0',
                                               itemId:'sexepersonneId',
                                               reference:'refsexepersonne',
                                               fieldLabel: 'Vous êtes ? ',
                                               labelWidth:70,
                                               columns:3,
                                               items:[
                                                 {
                                                   boxLabel: 'Monsieur',
                                                   name: 'perSexe',
                                                   inputValue: 'Mr',
                                                   margin:'0 7 0 0',
                                                   checked:'true'
                                                 },
                                                 {
                                                   boxLabel: 'Madame',
                                                   name: 'perSexe',
                                                   margin:'0 7 0 0',
                                                   inputValue: 'Mme'
                                                 },
                                                 {
                                                    boxLabel: 'Mademoiselle',
                                                    name: 'perSexe',
                                                    inputValue: 'Mle'
                                                  }
                                               ]
                                             }

                                          ]
                                        },
                                        {
                                          xtype:'textfield',
                                          name: 'perEmail',
                                          inputType: 'email',
                                          width:'99%',
                                          height:40,
                                          margin:'0 0 5 0',
                                          reference: 'refemail',
                                          emptyText: 'E-mail',
                                          cls:'styled-textfield',
                                          allowBlank:false
                                        },
                                        {
                                          xtype:'container',
                                          width:'99%',
                                          height:40,
                                          margin:'0 0 5 0',
                                          layout:{
                                            type:'hbox',
                                            align:'left',
                                            pack:'start'
                                          },
                                          items:[

                                            {
                                              xtype: 'textfield',
                                              width:'21%',
                                              height:40,
                                              margin:'0 5 0 0',
                                              scrollable:true,
                                              name: 'perIndicatif',
                                              cls:'styled-textfield',
                                              emptyText:'Indicatif'
                                            },
                                            {
                                              xtype:'numberfield',
                                              name: 'perTelephone',
                                              itemId:'pertelephoneId',
                                              minValue:9999999,
                                              maxValue:999999999999,
                                              width:'39%',
                                              height:40,
                                              margin:'0 5 5 0',
                                              cls:'styled-textfield',
                                              reference: 'reftelphone',
                                              emptyText: 'Téléphone',
                                              allowBlank:false
                                            },
                                            {
                                            xtype:'numberfield',
                                            name: 'perTelephone2',
                                            itemId:'pertelephone2Id',
                                            minValue:9999999,
                                            maxValue:999999999999,
                                            width:'39%',
                                            height:40,
                                            margin:'0 0 5 0',
                                            cls:'styled-textfield',
                                            reference: 'reftelphone2',
                                            emptyText: 'Confirmer téléphone',
                                            allowBlank:false
                                           }
                                          ]
                                        },
                                        {
                                          xtype:'container',
                                          width:'99%',
                                          margin:'0 0 5 0',
                                          height:40,
                                          layout:{
                                          type:'hbox',
                                          align:'left',
                                          pack:'start'
                                          },
                                          items:[
                                            {
                                              xtype:'textfield',
                                              width:'39%',
                                              itemId: 'personnemdp1d',                                                                                                                                                            width:'33%',
                                              height:40,
                                              name: 'perMotDePasse',
                                              inputType: 'password',
                                              maxLength:250,
                                              minLength:6,
                                              reference: 'refpersonemotdepasse1',
                                              emptyText: 'Mode de passe',
                                              margin:'0 5 0 0',
                                              allowBlank:false,
                                              cls:'styled-textfield',
                                              triggers:{
                                                clear:{
                                                  //cls: 'fa_home',
                                                  cls :'x-fa fa-eye basecolor-bis',
                                                  tooltip:'Afficher le mot de passe',
                                                  handler:'onAfficherMotdepasse'
                                                }
                                              },
                                              hidden:false
                                            },
                                            {
                                              xtype:'textfield',
                                              width:'39%',
                                              itemId: 'personnemdp1dbis',                                                                                                                                                            width:'33%',
                                              height:40,
                                              name: 'perMotDePassebis',
                                              inputType: 'text',
                                              maxLength:250,
                                              minLength:6,
                                              reference: 'refpersonemotdepasse1bis',
                                              emptyText: 'Mode de passe',
                                              margin:'0 5 0 0',
                                              allowBlank:true,
                                              cls:'styled-textfield',
                                              triggers:{
                                                clear:{
                                                  //cls: 'fa_home',
                                                  cls :'x-fa fa-eye basecolor-bis',
                                                  tooltip:'Afficher le mot de passe',
                                                  handler:'onAfficherMotdepassebis'
                                                }
                                              },
                                              hidden:true
                                            },
                                            {
                                              xtype:'textfield',
                                              width:'39%',
                                              itemId: 'personnemdp2d',                                                                                                                                                                width:'33%',
                                              height:40,
                                              name: 'perMotDePasse2',
                                              inputType: 'password',
                                              maxLength:250,
                                              minLength:6,
                                              reference: 'refpersonemotdepasse2',
                                              emptyText: 'Mode de passe',
                                              allowBlank:false,
                                              cls:'styled-textfield',
                                              triggers:{
                                              clear:{
                                                cls :'x-fa fa-eye basecolor-bis',
                                                tooltip:'Afficher le mot de passe',
                                                handler:'onAfficherMotdepasse2'
                                              }
                                             },
                                             hidden:false
                                            },
                                            {
                                              xtype:'textfield',
                                              width:'39%',
                                              itemId: 'personnemdp2dbis',                                                                                                                                                                width:'33%',
                                              height:40,
                                              name: 'perMotDePasse2bis',
                                              inputType: 'text',
                                              maxLength:250,
                                              minLength:6,
                                              reference: 'refpersonemotdepasse2bis',
                                              emptyText: 'Mode de passe',
                                              allowBlank:true,
                                              cls:'styled-textfield',
                                              triggers:{
                                                clear:{
                                                  cls :'x-fa fa-eye basecolor-bis',
                                                  tooltip:'Afficher le mot de passe',
                                                  handler:'onAfficherMotdepasse2bis'
                                                }
                                               },
                                               hidden:true
                                            }
                                          ]
                                        },
                                        {
                                          xtype:'container',
                                          width:'99%',
                                          height:45,
                                          layout:{
                                            type:'hbox',
                                            align:'center',
                                            pack:'center'
                                          },
                                          items:[
                                            {
                                              xtype : 'button',
                                              text:'Annuler',
                                              width:150,
                                              scale:'large',
                                              iconCls : 'x-fa fa-remove colorgrisfonce',
                                              cls:'x-button-bas-page',
                                              margin:'0 8 0 0',
                                              handler:'onAnnulerForm'
                                            },
                                            {
                                              xtype : 'button',
                                              text:'Envoyer',
                                              width:150,
                                              scale:'large',
                                              iconCls : 'x-fa fa-check colorgrisfonce',
                                              cls:'x-button-bas-page',
                                              margin:'0 0 0 0',
                                              handler:'onInscriptionphysique'
                                            }
                                          ]
                                        }

                                      ]
                                   }
                              ]
                            }
                          ]
                        }
                    ]
                }
            ]
        },
        {
            xtype: 'container',
            layout:{
                type:'hbox',
                align:'center',
                pack:'center'
            },
            region :'south',
            margin : '0 3 3 3',
            height:'7%',
            cls:'formfondinverse',
            //cls:'fontblanc',
            items:[
                {
                    xtype : 'button',
                    text: 'About us',
                    scale:'large',
                    iconCls : 'x-fa fa-phone basecolorbis',
                    cls:'x-button-basecolorbis2',
                    margin:'0 20 0 0',
                    handler:'onPropos'
                },
                {
                    xtype : 'button',
                    text: 'Copyright',
                    scale:'large',
                    iconCls : 'x-fa fa-copyright basecolorbis',
                    cls:'x-button-basecolorbis2',
                    margin:'0 0 0 0',
                    handler:'onCopyright'
                }
            ]
        }
    ]
});
