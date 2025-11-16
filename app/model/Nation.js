Ext.define('yesno.model.Nation', {
	extend: 'Ext.data.Model',
	fields: [
		{name: 'id', type: 'int'},
		{name: 'natNom', type: 'string'},
		{name: 'natAutreNom', type: 'string'},
		{name: 'natInitial', type: 'string'},
		{name: 'natDevise', type: 'string'},
		{name: 'natSuperficie', type: 'int'},
		{name: 'natDateCreat', type: 'date'},
		{name: 'natHeureLocale', type: 'date'},
		{name: 'natPopulation', type: 'int'},
		{name: 'natLatitude', type: 'string'},
		{name: 'natlongitude', type: 'string'},
		{name: 'natLaic', type: 'boolean'},
		{name: 'natDrapeau', type: 'string'},
		{name: 'natCouleur', type: 'string'},
		{
            name: 'continent_id',
            type: 'int',
            convert: function(val,row) {
                return (row.data.continent? row.data.continent.id : '0');
            }
        }
	]
});