Ext.define('yesno.view.main.MainController', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.main',

    onItemSelected: function (sender, record) {
        Ext.Msg.confirm('Confirm', 'Are you sure?', 'onConfirm', this);
    },

    singleton:true,

    init: function(){
        this.control({
            'formaccueil > container > container > form > combobox#refnationinscriptionId':{
                change: this.onChoixNation
            },
            'formaccueil > container > container > form > container > textfield#personnemdp1dbis':{
                change: this.onSaisieMotdePasseVisible
            },
            'formaccueil > container > container > form > container > textfield#personnemdp2dbis':{
                change: this.onSaisieMotdePasseVisiblebis
            }
        });
    },

    onSaisieMotdePasseVisible:function(zt){
       //var cbxnation = this.lookupReference('refnationinscription');
       var zonemmdp = this.lookupReference('refpersonemotdepasse1');
       var zonemmdpbis = this.lookupReference('refpersonemotdepasse1bis');

        if(zonemmdpbis.value){
            zonemmdp.setValue(zonemmdpbis.value)
        }
    },

    onSaisieMotdePasseVisiblebis:function(zt){
       //var cbxnation = this.lookupReference('refnationinscription');
       var zonemmdp = this.lookupReference('refpersonemotdepasse2');
       var zonemmdpbis = this.lookupReference('refpersonemotdepasse2bis');

        if(zonemmdpbis.value){
            zonemmdp.setValue(zonemmdpbis.value)
        }
    },

    onChoixNation:function(zt){
      var cbxnation = this.lookupReference('refnationinscription');
      var zoneindicatif = this.lookupReference('refindicatif');
          zoneindicatif.reset();

      var url = Global.appServer+'action/lister?package=nsback&classe=Indicatif&nation_id='+cbxnation.value;
            IndicatifStore.refreshProxy(url);
            IndicatifStore.reload();

      //console.log('cbxnation',cbxnation.value);
      //console.log('zoneindicatif',zoneindicatif);

      //var previews = Ext.ComponentQuery.query('#imgformpreviewreservePhotoId')[0];
      //previews.setSrc('resources/images/'+type.lastValue+'.png');

    },

    onConfirm: function (choice) {
        if (choice === 'yes') {
            //
        }
    },

    onFormInscription:function(){
         this.lookupReference('espacetravail').setActiveItem(1);
    },
    onRetourAccueil:function(){
        this.lookupReference('espacetravail').setActiveItem(0);
    },
    onAnnulerInscription: function(btn) {
        form = this.lookupReference('forminscritpion');
        form.reset();
    },

    // onAfficherMotdepasse: function(btn) {
    //     alert('Mot de passe afficher');
    // },

     onInscriptionMorale:function(btn) {
            var moi = this;
            var form = btn.up('form');
            if(form.isValid()){
                var record = form.getValues();
                if(record.entTelephone == record.entTelephone2){
                    if(record.entMotDePasse == record.entMotDePasse2){

                      var parametres          = form.getValues();
                          parametres.classe   = 'yesnoback.Entite';
                     
                      Ext.data.JsonP.request(
                          {
                              params: parametres,
                              // method: 'POST',
                              url:Global.appServer+'action/inscriptionmorale',
                              timeout: Global.timeOut,
                              success: function(reponse) {
                                  // var reponse = Ext.JSON.decode(rep.responseText);
                                  if(reponse.success==true){
                                      moi.getViewModel().set('message','<center><i><font style="color:#1E7FCB;font-size:22px;">Félicitation votre compte a été créé avec succès.</font><br><br><font style="font-size:16px;">Un message de confirmation sera envoyé à votre numéro de téléphone : <font style="color:#1E7FCB;font-size:16px;">'+record.entTelephone+'</font></i></center>');
                                      moi.lookupReference('espacetravail').setActiveItem(0);
                                      Message.show();
                                  }else{
                                    MainData.set('message','Désolé, <center><i><font style="color:red;font-size:22px;">'+reponse.msg+'<center><i></font>');
                                    Message.show();
                                  }
                              }
                          });
                       
                    }else{
                        var mdp1 = form.down('#entitemdp1d');
                            mdp1.setValue('');

                        var mdp1bis = form.down('#entitemdp1dbis');
                            mdp1bis.setValue('');

                        var mdp2 = form.down('#entitemdp2d');
                            mdp2.setValue('');

                        var mdp2bis = form.down('#entitemdp2dbis');
                            mdp2bis.setValue('');

                        MainData.set('message','Désolé, le mot de passe saisie doit être  identique dans les deux champs!');
                        Message.show();
                    }
                }else{
                    var tel1 = form.down('#enttelephoneId');
                        tel1.setValue('');
                    var tel2 = form.down('#enttelephone2Id');
                        tel2.setValue('');
                    MainData.set('message','Désolé, le numéro de téléphone saisie doit être identique dans les deux champs!');
                    Message.show();
                }
            }else{
                MainData.set('message','Désolé, le formulaire mal rempli !');
                Message.show();
            }
        },

     onInscriptionphysique:function(btn) {
            var moi = this;
            var form = btn.up('form');
            if(form.isValid()){
                var record = form.getValues();
                if(record.perTelephone == record.perTelephone2){
                    if(record.perMotDePasse == record.perMotDePasse2){
                        //this.getViewModel().set('message','<center><i><font style="color:#1E7FCB;font-size:22px;">Félicitation votre compte a été créé avec succès.</font><br><br><font style="font-size:16px;">Un message de confirmation sera envoyé à votre numéro de téléphone : <font style="color:#1E7FCB;font-size:16px;">'+record.perTelephone+'</font></i></center>');

                         var parametres          = form.getValues();
                          parametres.classe   = 'yesnoback.Personne';
                     
                          Ext.data.JsonP.request(
                              {
                                  params: parametres,
                                  // method: 'POST',
                                  url:Global.appServer+'action/inscriptionphysique',
                                  timeout: Global.timeOut,
                                  success: function(reponse) {
                                      // var reponse = Ext.JSON.decode(rep.responseText);
                                      if(reponse.success==true){
                                          moi.getViewModel().set('message','<center><i><font style="color:#1E7FCB;font-size:22px;">Félicitation votre compte a été créé avec succès.</font><br><br><font style="font-size:16px;">Un message de confirmation sera envoyé à votre numéro de téléphone : <font style="color:#1E7FCB;font-size:16px;">'+record.perTelephone+'</font></i></center>');
                                          moi.lookupReference('espacetravail').setActiveItem(0);
                                          Message.show();
                                      }else{
                                        MainData.set('message','Désolé, <center><i><font style="color:red;font-size:22px;">'+reponse.msg+'<center><i></font>');
                                        Message.show();
                                      }
                                  }
                              });
                    }else{
                        var mdp1 = form.down('#personnemdp1d');
                            mdp1.setValue('');

                        var mdp1bis = form.down('#personnemdp1dbis');
                            mdp1bis.setValue('');

                        var mdp2 = form.down('#personnemdp2d');
                            mdp2.setValue('');

                        var mdp2bis = form.down('#personnemdp2dbis');
                            mdp2bis.setValue('');

                        MainData.set('message','Désolé, le mot de passe saisie doit être  identique dans les deux champs!');
                        Message.show();
                    }
                }else{
                    var tel1 = form.down('#pertelephoneId');
                        tel1.setValue('');
                    var tel2 = form.down('#pertelephone2Id');
                        tel2.setValue('');
                    MainData.set('message','Désolé, le numéro de téléphone saisie doit être identique dans les deux champs!');
                    Message.show();
                }
            }else{
                MainData.set('message','Désolé, le formulaire mal rempli !');
                Message.show();
            }
        },

     onQuitterMessage:function(){
        Message.close();
     },

     onAfficherEntMotdepasse:function(){
       var zonemdp = Ext.ComponentQuery.query('#entitemdp1d')[0];
       var zonemdpbis = Ext.ComponentQuery.query('#entitemdp1dbis')[0];
        zonemdp.setHidden(true);
        zonemdpbis.setHidden(false);

        zonemdpbis.setValue(zonemdp.value);
     },

     onAfficherEntMotdepassebis:function(){
        var zonemdp = Ext.ComponentQuery.query('#entitemdp1d')[0];
        var zonemdpbis = Ext.ComponentQuery.query('#entitemdp1dbis')[0];
         zonemdp.setHidden(false);
         zonemdpbis.setHidden(true);
      },

      onAfficherEntMotdepasse2:function(){
         var zonemdp2 = Ext.ComponentQuery.query('#entitemdp2d')[0];
         var zonemdp2bis = Ext.ComponentQuery.query('#entitemdp2dbis')[0];
          zonemdp2.setHidden(true);
          zonemdp2bis.setHidden(false);

          zonemdp2bis.setValue(zonemdp2.value);
       },

       onAfficherEntMotdepasse2bis:function(){
          var zonemdp2 = Ext.ComponentQuery.query('#entitemdp2d')[0];
          var zonemdp2bis = Ext.ComponentQuery.query('#entitemdp2dbis')[0];
           zonemdp2.setHidden(false);
           zonemdp2bis.setHidden(true);
        },


      onAfficherMotdepasse:function(){
       var zonemdp = Ext.ComponentQuery.query('#personnemdp1d')[0];
       var zonemdpbis = Ext.ComponentQuery.query('#personnemdp1dbis')[0];
        zonemdp.setHidden(true);
        zonemdpbis.setHidden(false);

        zonemdpbis.setValue(zonemdp.value);
     },

     onAfficherMotdepassebis:function(){
        var zonemdp = Ext.ComponentQuery.query('#personnemdp1d')[0];
        var zonemdpbis = Ext.ComponentQuery.query('#personnemdp1dbis')[0];
         zonemdp.setHidden(false);
         zonemdpbis.setHidden(true);
      },

      onAfficherMotdepasse2:function(){
         var zonemdp2 = Ext.ComponentQuery.query('#personnemdp2d')[0];
         var zonemdp2bis = Ext.ComponentQuery.query('#personnemdp2dbis')[0];
          zonemdp2.setHidden(true);
          zonemdp2bis.setHidden(false);

          zonemdp2bis.setValue(zonemdp2.value);
       },

       onAfficherMotdepasse2bis:function(){
          var zonemdp2 = Ext.ComponentQuery.query('#personnemdp2d')[0];
          var zonemdp2bis = Ext.ComponentQuery.query('#personnemdp2dbis')[0];
           zonemdp2.setHidden(false);
           zonemdp2bis.setHidden(true);
        },

    onConnecter:function(){

        var email = this.lookupReference('refemailconnect').value;
        var mdp = this.lookupReference('refmodepasse').value;

        /* var souv = this.lookupReference('sesouvenir').value;

        if(souv){
            localStorage.setItem('tel',tel);
            localStorage.setItem('mdp',mdp);
        } */



        var moi = this;
        var parametres = [];
        parametres.email    = email;
        parametres.motdepasse   = Global.sha256(mdp);
        Ext.data.JsonP.request(
            {
                params: parametres,
                // method: 'POST',
                url: yesno.model.Global.appServer+'action/connecter',
                timeout: Global.timeOut,
                success: function(reponse) {
                    // var reponse = Ext.JSON.decode(rep.responseText);
                    if(reponse.success){
                        //moi.getViewModel().set('message','<center><i><font style="color:blue;font-size:22px;">'+reponse.msg+'<br><br>Vous ête connecter en tant que : '+reponse.typeclient+'</font></i></center>');

                        

                       
                        // MainData.set('palette',reponse.nation.natCouleur);
                        // MainData.set('nbcnt',reponse.nbcnt);
                        // MainData.set('message',reponse.message);


                        // var conv = 'data:image/jpg;base64,'+btoa(atob(reponse.nation.natDrapeau));
                        // var affichedrapeau = Ext.ComponentQuery.query('#viewdrapeauId')[0];
                        //     affichedrapeau.setSrc(conv);

                        // var convb = 'data:image/jpg;base64,'+btoa(atob(reponse.nation.natArmoirie));
                        // var affichearmoirie = Ext.ComponentQuery.query('#viewarmoirieId')[0];
                        //     affichearmoirie.setSrc(convb);

                        //  var convc = 'data:image/jpg;base64,'+btoa(atob(reponse.nation.natPlace));
                        //  var afficheplace = Ext.ComponentQuery.query('#viewplaceId')[0];
                        //         afficheplace.setSrc(convc);

                        if(reponse.type="morale"){
                          if(reponse.data.entEtat == 1){
                              localStorage.setItem('email',email);
                              localStorage.setItem('mdp',mdp);

                              Global.util = reponse.data.id;
                              Global.login = reponse.data.entEmail
                              Global.motDePasse = reponse.data.entMotDePasse

                              MainData.set('courant',reponse.data);
                              MainData.set('dossiers',reponse.dossiers);
                              MainData.set('requetes',reponse.requettes);
                              MainData.set('circuits',reponse.circuits);
                              MainData.set('utilisateurs',reponse.utilisateurs);

                            yesno.app.getMainView().setActiveItem(1);

                            if(reponse.circuits == 0){
                              moi.getViewModel().set('message','<center><i><font style="color:blue;font-size:20px;">Aucun circuit de traitement de dossier n\'a été crée.<br> Vous devez crée un circuit de traitement pour commencer.</font></i></center>');
                              moi.lookupReference('workspacemorale').setActiveItem(2);
                            }else{
                              var params = "package=yesnoback&classe=Circuit&entite_id="+reponse.data.id;
                              var url = yesno.model.Global.appServer+'action/lister?'+params;
                                  CircuitStore.refreshProxy(url);
                                  CircuitStore.reload();
                            }
                          }
                        }

                        if(reponse.type="physique"){
                          if(reponse.data.perEtat == 1){
                              localStorage.setItem('email',email);
                              localStorage.setItem('mdp',mdp);

                              Global.util = reponse.data.id;
                              Global.login = reponse.data.perEmail
                              Global.motDePasse = reponse.data.perMotDePasse

                              MainData.set('courant',reponse.data);
                              MainData.set('dossiers',reponse.dossiers);
                              MainData.set('requetes',reponse.requettes);

                            yesno.app.getMainView().setActiveItem(2);
                          }                          
                        }
                        
                    }else{
                        moi.getViewModel().set('message','<center><i><font style="color:red;font-size:22px;">Désolé, votre connexion a échoué pour la raison suivante :</font><br><br><font style="font-size:16px;">'+reponse.msg+'</font></i></center>');
                        Message.show();
                    }
                },
                failure: function(rep) {
                    Ext.Msg.alert('ECHEC DE CONNECTION', 'SERVEUR INACESSIBLE !');
                }
            }
        );
    },

    onDeconnecterMorale:function(btn){
        var parametres = [];
        parametres.login   = Global.login;
        parametres.motdepasse = Global.motDePasse;
        Ext.data.JsonP.request(
        	{
        		params: parametres,
        		url: yesno.model.Global.appServer+'action/deconnectermorale',
        		timeout: Global.timeOut,
        		success: function(reponse) {
        			if(reponse.success){
        				window.location.reload();
        			}else{

        			}
        		},
        		failure: function(rep) {

        		}
        	}
        );
    },

    onDeconnecterPhysique:function(btn){
        var parametres = [];
        parametres.login   = Global.login;
        parametres.motdepasse = Global.motDePasse;
        Ext.data.JsonP.request(
          {
            params: parametres,
            url: yesno.model.Global.appServer+'action/deconnecterphysique',
            timeout: Global.timeOut,
            success: function(reponse) {
              if(reponse.success){
                window.location.reload();
              }else{

              }
            },
            failure: function(rep) {

            }
          }
        );
    },

    onProfile:function(btn){
        alert('TAF');
    },

    onJoindreNation:function(){
        //this.lookupReference('espacetravail').setActiveItem(1);
        WinPays.show();
    },

    onFermerWinPays:function(){
        WinPays.close();
    },

    onFermerWinFormPays:function(){
       WinFormPays.close();
    },

    onSelectionnerPays: function(sender, record){
      //var grid = this.lookupReference('gridlistepays');
      //var selection = grid.getSelectionModel().getSelection();
        MainData.set('paysCourant',record);
        WinFormPays.show();
    },

    onAnnulerForm: function(btn) {
        var form = btn.up('form').getForm();
        form.reset();
    },

    onEnvoyerImageDrapeauArmoirie: function(btn) {
       var moi = this;
       var form = btn.up('form');
         if(form.isValid()){
             var parametres          = form.getValues();
             parametres.classe       = 'nsback.Nation';
             parametres.nation_id = MainData.get('paysCourant').id;
             form.submit({
                 params:parametres,
                 url:Global.appServer+'action/envoyerDrapeauArmoirie',

                 waitMsg: 'Téléchargement en cours ...'
             });
             MainData.set('message','Félicitation, les images sont bien envoyées');
             Message.show();
         }else{
             MainData.set('message','Formulaire mal renseigné !');
             Message.show();
         }
    },
    onDossier:function(btn) {
        this.lookupReference('workspacemorale').setActiveItem(0);
    },
    onRequete:function(btn) {
        this.lookupReference('workspacemorale').setActiveItem(1);
    },

    onCircuit:function(btn) {
        this.getViewModel().set('message','<center><i><font style="color:blue;font-size:20px;">Vous avez <font style="color:green;">'+this.getViewModel().get('circuits')+'</font> circuit(s) de traitement de dossier.</font></i></center>');
        this.lookupReference('workspacemorale').setActiveItem(2);
    },

    onUtilisateur:function(btn) {
        this.lookupReference('workspacemorale').setActiveItem(3);
    },
    
    onArchive:function(btn) {
        this.lookupReference('workspacemorale').setActiveItem(4);
    },

    onAjouterPublication:function(){
         this.lookupReference('workspacemorale').setActiveItem(5);
    },

    onDossierPhysique:function(btn) {
        this.lookupReference('workspacephysique').setActiveItem(0);
    },
    
    onRequetePhysique:function(btn) {
        this.lookupReference('workspacephysique').setActiveItem(1);
    },

    onReceptionPhysique:function(btn) {
        this.lookupReference('workspacephysique').setActiveItem(2);
    },

    onMorale:function(btn) {
        this.lookupReference('esapceinscription').setActiveItem(0);
    },
    onPhysique:function(btn) {
        this.lookupReference('esapceinscription').setActiveItem(1);
    },

    onSimple:function(btn) {
        this.lookupReference('esapcepublication').setActiveItem(0);
    },
    onDouble:function(btn) {
        this.lookupReference('esapcepublication').setActiveItem(1);
    },
    onSimpleImage:function(btn) {
        this.lookupReference('esapcepublication').setActiveItem(2);
    },
    onDoubleImage:function(btn) {
        this.lookupReference('esapcepublication').setActiveItem(3);
    },

    onFacebook:function(){
      var frame = Ext.create('Ext.container.Container', {
       renderTo: Ext.getBody(),
        items:[
          {
            width:500,
            height:500,
            margin: '3 3 3 3',
            html:{
              src:'http://localhost:1841/yesno.php'
            }
            // html:'<html><head><title>yesno.com</title><link rel="shortcut icon" href="http://localhost:1841/resources/yesnoicon.ico" type="image/x-icon" /><meta property="og:url" content="http://localhost:1841/yesno.php" /><meta property="og:type" content="website" /><meta property="og:title" content="YESNO" /><meta property="og:description"   content="YES OR NO" /><meta property="og:image" content="http://localhost:1841/resources/logoyesno.png" /></head><body><div id="fb-root"></div><script>(function(d, s, id) {var js, fjs = d.getElementsByTagName(s)[0];if (d.getElementById(id)) return;js = d.createElement(s); js.id = id;js.src = "https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v3.0";fjs.parentNode.insertBefore(js, fjs);}(document, "script", "facebook-jssdk"));</script><div>hello world, mon premier page à partager</div><div class="fb-share-button" data-href="http://localhost:1841/yesno.php" data-layout="button_count"></div></body></html>'
          }
        ]
      });
      frame.show();
    },

    onLinkedin:function(){
      alert("Partage sur Linkedin");
    },

    onWhatsapp:function(){
      alert("Partage sur Whatsapp");
    },

    onInstagram:function(){
      alert("Partage sur Instagram");
    },

    onXTwitter:function(){
      alert("Partage sur X Twitter");
    },

    onAjouterCircuit:function(btn) {
        var moi = this;
        var form = btn.up('form');
        if(form.isValid()){
            var parametres        = form.getValues();
            parametres.classe     = 'yesnoback.Circuit';
            parametres.entite_id  = this.getViewModel().get('courant').id;
            Ext.data.JsonP.request(
                {
                    params: parametres,
                    // method: 'POST',
                    url:Global.appServer+'action/ajouter',
                    timeout: Global.timeOut,
                    success: function(reponse) {
                        // var reponse = Ext.JSON.decode(rep.responseText);
                        if(reponse.success==true){
                            moi.getViewModel().set('message','<center><i><font style="color:blue;font-size:20px;">Le circuit :'+parametres.cirNom+' a été créé avec succès.</font></i></center>');
                            // on raffrichira le grid circuit 
                            var grid = moi.lookupReference('refgridcircuit'); 
                                grid.getStore().reload(); 
                            // Actualisation du nombre de circuit
                                var parametres2 = [];
                                    parametres2.entite_id   = parametres.entite_id;
                                    Ext.data.JsonP.request(
                                      {
                                        params: parametres2,
                                        url: yesno.model.Global.appServer+'action/rechercherEntite',
                                        timeout: Global.timeOut,
                                        success: function(reponse) {
                                          if(reponse.success){
                                             MainData.set('circuits',reponse.circuits);
                                          }else{

                                          }
                                        },
                                        failure: function(rep) {

                                        }
                                      }
                                    );

                            moi.lookupReference('ecrancircuit').setActiveItem(0); // form avec grid
                            Message.show();
                        }else{
                          MainData.set('message','Désolé, <center><i><font style="color:red;font-size:22px;">'+reponse.msg+'<center><i></font>');
                          Message.show();
                        }
                    }
                });
        }else{
            MainData.set('message','Désolé, le formulaire mal rempli !');
            Message.show();
        }
    },
    
    onAjouterNouveauCircuit:function(){
        this.lookupReference('refbtnajoutercircuit').setHidden(true);
        this.lookupReference('refbtnretourgridcircuitId').setHidden(false);
        this.lookupReference('ecrancircuit').setActiveItem(1);
    },

    onRetourGridCircuit:function(){
        this.lookupReference('refbtnajoutercircuit').setHidden(false);
        this.lookupReference('refbtnretourgridcircuitId').setHidden(true);
        this.lookupReference('ecrancircuit').setActiveItem(0);
    }


});
