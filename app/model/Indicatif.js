Ext.define('yesno.model.Indicatif', {
	extend: 'Ext.data.Model',
	fields: [
		{name: 'id', type: 'int'},
		{name: 'indVal', type: 'string'},
		{
            name: 'nation_id',
            type: 'int',
            convert: function(val,row) {
                return (row.data.nation? row.data.nation.id : '0');
            }
        }
	]
});