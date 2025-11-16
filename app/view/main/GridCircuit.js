Ext.define('yesno.view.main.GridCircuit', {
	extend: 'Ext.grid.Panel',
	xtype: 'gcircuit',
	reference:'refgridcircuit',
	stateful: false,
	title:false,
	store: {
		type: 'circuit'
	},
	width: Ext.getBody().getViewSize().width,
    height: Ext.getBody().getViewSize().height,
	columns: [
		{
			dataIndex: 'cirDescription',
			align:'left',
			flex: 1,
			hidden: false,
			renderer:function(value,record,row){
                return "<html><body height=100px><br><img src='resources/publication.jpg' width='100' height='80' style='border-radius: 20px' align='left'><font style='color:#17657D;font-size:14px;'><b> Nom du circuit : "+row.data.cirNom+"</b></font><font style='font-size:14px;'> <br><b> Description : </b>"+value+"...<br><b> Etat actuel : </b>"+row.data.cirEtat+" <b> Date de début : </b>"+row.data.cirDateDebut.toLocaleDateString()+" <b> Date de fin : </b>"+row.data.cirDateFin?.toLocaleDateString()+"</body></html>";
            }
		}
	]
});