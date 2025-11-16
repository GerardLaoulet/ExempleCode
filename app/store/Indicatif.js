Ext.define('yesno.store.Indicatif', {
	extend: 'Ext.data.Store',
	alternateClassName: 'IndicatifStore',
	alias: 'store.indicatif',
	singleton: true,

	requires: [
		'yesno.model.Indicatif',
		'Ext.data.proxy.JsonP'
	],

	model: 'yesno.model.Indicatif',
	autoLoad: false,
	buffered: true,
	// pageSize:7,
	remoteFilter: false,

	proxy: {
		type: 'jsonp',
		//url: yesno.model.Global.appServer+'action/lister?package=nsback&classe=Indicatif',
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