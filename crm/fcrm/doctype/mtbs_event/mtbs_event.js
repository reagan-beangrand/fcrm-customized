// Copyright (c) 2025, Frappe Technologies Pvt. Ltd. and contributors
// For license information, please see license.txt


frappe.ui.form.on("MTBS Event", {
    /*onload(frm){
        console.log('onload');

    },
    setup(frm){
        console.log('setup');

    },
 	refresh(frm) {
        console.log('refresh; ', frm.doc.name);        
 	},*/
    validate(frm){
        //console.log('validate: ',frm.doc.name);
        //console.log('frm.doc.primary_mua: ',frm.doc.primary_mua);
        //console.log('frm.doc.secondary_mua: ',frm.doc.secondary_mua);
        //debugger;
        if(frm.doc.event_date < frappe.datetime.get_today()){
            frappe.msgprint(__('You can not select past date in Date'));
            frappe.validated = false;
        }else if(frm.doc.primary_mua.toLowerCase() === frm.doc.secondary_mua.toLowerCase()){
            frappe.msgprint('Primary and Secondary MUA should not be same person');
            frappe.validated = false;
        }
    },
    /*before_submit(frm){
        console.log('before_submit: ',frm.doc.name);
    },
    before_save(frm){
        console.log('before_save: ',frm.doc.name);
    },*/
 });
