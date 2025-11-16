Ext.define('yesno.model.Circuit', {
	extend: 'Ext.data.Model',
	fields: [
		{name: 'id', type: 'int'},
		{name: 'cirNom', type: 'string'},
		{name: 'cirDescription', type: 'string'},
		{name: 'cirEtat', type: 'string'},
		{name: 'cirDateDebut', type: 'date'},
		{name: 'cirDateFin', type: 'date'},
		{
            name: 'entite_id',
            type: 'int',
            convert: function(val,row) {
                return (row.data.entite? row.data.entite.id : '0');
            }
        }
	]
});