Ext.define('yesno.view.main.Circuit', {
    extend: 'Ext.panel.Panel',
    // extend: 'Ext.container.Container',
    xtype: 'formcircuit',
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
          xtype : 'form', 
          height: 400,
          reference:'formulairecircuit',
          cls:'fondForm',
          //region:'east',
          layout:{
            type:'vbox',
            align:'center',
            pack:'end'
          },
          items:[
            {
               xtype : 'label',               
               margin:'0 8 0 0',
               bind:'<font style="font-size:15px;">Créer un nouveau circuit de traitement de dossier</font>'
            }, 
            {
               xtype : 'label',               
               margin:'0 8 20 0',
               bind:'Par ex: Appel d\'offre, Candidature à un poste etc.'
            }, 
            {
              xtype:'textfield',
              width:500,
              height:40,
              margin:'10 5 0 0',
              name: 'cirNom',
              reference: 'refcirnom',
              emptyText: 'Nom du circuit',
              maxLength:250,
              allowBlank:false,
              cls:'styled-textfield'
            },                                       
            {
              xtype:'textareafield',
              width:500,
              margin:'10 5 5 0',
              name: 'cirDescription',
              reference: 'refcirdescription',
              emptyText: 'Description du circuit ... ',
              maxLength:500,
              allowBlank:false,
              cls:'styled-textfield'
            },
           {
                xtype:'container',
                width:500,
                height:40,
                layout:'hbox',
                margin:'0 0 5 0',
                items:[
                    {
                      xtype: 'datefield',                     
                      format: 'd/m/Y',      
                      minValue:new Date(),      
                      fieldLabel: 'Date début',
                      name: 'cirDateDebut',
                      msgTarget: 'under',
                      invalidText: '"{0}" = Mauvais format. "{1}" = Bon format.',
                      labelWidth:70,
                      height:40,
                      margin:'0 10 0 0',
                      //emptyText: 'jj/mm/aaaa ',
                      cls:'styled-textfield',
                      allowBlank:false
                    },
                    {
                      xtype: 'datefield',                     
                      format: 'd/m/Y',      
                      minValue:new Date(),      
                      fieldLabel: 'Date Fin',
                      name: 'cirDateFin',
                      msgTarget: 'under',
                      invalidText: '"{0}" = Mauvais format. "{1}" = Bon format.',
                      labelWidth:60,
                      height:40,
                      //emptyText: 'jj/mm/aaaa ',
                      cls:'styled-textfield',
                      allowBlank:true
                    }
                ]
            },
            {
                 xtype: 'radiogroup',
                 name: 'cirTypeDepot',
                 width:500,
                 height:60,
                 margin:'10 10 0 0',
                 // itemId:'sexepersonneId',
                 reference:'reftypedepot',
                 fieldLabel: 'Les dossiers peuvent être déposé ? ',
                 labelWidth:165,
                 columns:3,
                 items:[
                     {
                         boxLabel: 'En physique ou en ligne',
                         name: 'cirTypeDepot',
                         inputValue: 'PhyAndLigne',
                         margin:'0 10 0 0',
                         checked:'true'
                     },
                     {
                         boxLabel: 'En ligne uniquement',
                         name: 'cirTypeDepot',
                         margin:'0 10 0 0',
                         inputValue: 'Ligne'
                     },
                     {
                          boxLabel: 'En physique uniquement',
                          name: 'cirTypeDepot',
                          inputValue: 'Physiquement'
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
                  handler:'onAjouterCircuit'
                }
              ]
            }

          ]
       }
    ]
 });