Ext.define('yesno.store.Type', {
	extend: 'Ext.data.Store',
	alternateClassName: 'TypeStore',
	alias: 'store.type',
	singleton: true,

	requires: [
		'yesno.model.Type',
		'Ext.data.proxy.JsonP'
	],

	model: 'yesno.model.Type',
	autoLoad: true,
	buffered: false,
	pageSize:10,
	remoteFilter: true,

	proxy: {
		type: 'jsonp',
		url: yesno.model.Global.appServer+'action/lister?package=yesnoback&classe=Type',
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