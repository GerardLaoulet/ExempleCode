Ext.define('yesno.store.Circuit', {
	extend: 'Ext.data.Store',
	alternateClassName: 'CircuitStore',
	alias: 'store.circuit',
	singleton: true,

	requires: [
		'yesno.model.Circuit',
		'Ext.data.proxy.JsonP'
	],

	model: 'yesno.model.Circuit',
	autoLoad: false,
	buffered: true,
	// pageSize:7,
	remoteFilter: false,

	proxy: {
		type: 'jsonp',
		//url: yesno.model.Global.appServer+'action/lister?package=yesnoback&classe=Circuit&entite_id',
		reader: {
			type: 'json',
			rootProperty:'data',
			totalProperty: 'total'
		}
	},

	refreshProxy: function(url){
		this.getProxy().setUrl(url);
	}
});