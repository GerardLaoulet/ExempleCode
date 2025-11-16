Ext.define('yesno.store.Nation', {
	extend: 'Ext.data.Store',
	alternateClassName: 'NationStore',
	alias: 'store.nation',
	singleton: true,

	requires: [
		'yesno.model.Nation',
		'Ext.data.proxy.JsonP'
	],

	model: 'yesno.model.Nation',
	autoLoad: false,
	buffered: true,
	pageSize:10,
	remoteFilter: false,

	proxy: {
		type: 'jsonp',
		//url: yesno.model.Global.appServer+'action/lister?package=nsback&classe=Nation',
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