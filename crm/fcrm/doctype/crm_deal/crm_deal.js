// Copyright (c) 2023, Frappe Technologies Pvt. Ltd. and contributors
// For license information, please see license.txt

frappe.ui.form.on("CRM Deal", {
	/*setup(frm) {
        // write setup code
		frm.add_custom_button("Create Quotation", () => {
                console.log("botton clicked");
        });
		console.log('setup');
    },*/
	validate(frm){
		
        //console.log('validate: ',frm.doc.service_type);
        //console.log('frm.doc.primary_mua: ',frm.doc.primary_mua);
        //console.log('frm.doc.secondary_mua: ',frm.doc.secondary_mua);
        //debugger;
		//Other than Bridal Makeup validation
		if(frm.doc.service_type!=undefined && frm.doc.service_type.trim()!= 'SERT-00001'){
			if(frm.doc.date_of_joining < frappe.datetime.get_today()){
				frappe.msgprint(__('You can not select past date in Date'));
				frappe.validated = false;
			}
		}
		//Bridal Makeup validation
		if(frm.doc.service_type!=undefined && frm.doc.service_type == 'SERT-00001'){ 
			if(frm.doc.datetime < frappe.datetime.get_today()){
				frappe.msgprint(__('You can not select past date in Date'));
				frappe.validated = false;
			} else {
				let primary = frm.doc.primary_mua;
				let secondary = frm.doc.secondary_mua;
				if(primary != undefined && secondary != undefined){
						if(primary.toLowerCase() === secondary.toLowerCase()){
						frappe.msgprint('Primary and Secondary MUA should not be same person');
						frappe.validated = false;
					}			
				}

			}
				
		}
    },
	service_type: function(frm){
		debugger;
		//let result;
		doc_value=frm.doc;
		frm.event_type = true;
		frm.class = true;
		if(doc_value.service_type.trim() === "SERT-00001"){
			frm.event_type = true;
			frm.class = false;
			frm.trigger("toggle_bridal_makeup_fields");
			//result= true;
		} else if(doc_value.service_type.trim() === "SERT-00002"){
			frm.event_type = false;
			frm.class = true;
			frm.trigger("toggle_SD_class_fields");
			//result= true
		}else if(doc_value.service_type.trim() === "SERT-00003"){
			frm.batch = false;
			frm.event_type = false;
			frm.class = true;
			frm.trigger("toggle_MC_class_fields");
			//result = true;
		}else {			
			frm.trigger("toggle_default_fields");
		}
		
	},
	/*onload_post_render:function(frm){
		//debugger;	
		//frm.trigger("toggle_default_fields");

	},*/
	refresh(frm) {		
		//frm.event_type = true;
		//frm.class = false;	
		
		frm.add_web_link(`/crm/deals/${frm.doc.name}`, __("Open in Portal"));
	},
	toggle_default_fields:function(frm){
		//debugger;
		doc_value=frm.doc;
		frm.toggle_display(["event_type","datetime","primary_mua","secondary_mua"], true);
		frm.toggle_display(["admission_number","date_of_joining","course_name","batch"], true);
		if(doc_value.event_type !=undefined) doc_value.event_type ='';
		if(doc_value.datetime !=undefined) doc_value.datetime='';
		if(doc_value.primary_mua !=undefined)	doc_value.primary_mua='';
		if(doc_value.secondary_mua !=undefined)	doc_value.secondary_mua='';
		if(doc_value.admission_number !=undefined)	doc_value.admission_number='';
		if(doc_value.course_name !=undefined)	doc_value.course_name='';
		if(doc_value.date_of_joining !=undefined)	doc_value.date_of_joining='';
		if(doc_value.batch !=undefined)	doc_value.batch='';
		//frm.toggle_reqd(["event_type","datetime","primary_mua","secondary_mua"], false);
		//frm.toggle_reqd(["admission_number","date_of_joining","course_name","batch"], false);

	},
	toggle_MC_class_fields:function(frm){
		//debugger;	
		doc_value=frm.doc;
		frm.toggle_display(["admission_number","date_of_joining","course_name","batch"], frm.class);	
		//frm.toggle_reqd(["admission_number","date_of_joining","course_name","batch"], frm.class);
		//frm.toggle_reqd(["event_type","datetime","primary_mua","secondary_mua"], frm.event_type);
		if(doc_value.event_type !=undefined)
			doc_value.event_type ='';
		if(doc_value.datetime !=undefined)
			doc_value.datetime ='';
		if(doc_value.primary_mua !=undefined)
			doc_value.primary_mua ='';
		if(doc_value.secondary_mua !=undefined)
			doc_value.secondary_mua ='';			
		frm.toggle_display(["event_type","datetime","primary_mua","secondary_mua"], frm.event_type);

		//frm.toggle_reqd("batch", frm.batch);
		if(doc_value.batch !=undefined)
			doc_value.batch ='';				
		frm.toggle_display(["batch"], frm.batch);			
		
	},
	toggle_SD_class_fields: function(frm){
		//debugger;
		doc_value=frm.doc;
		//console.log('frm.event_type: ', frm.event_type);
		//console.log('frm.class: ', frm.class);
		frm.toggle_display(["admission_number","date_of_joining","course_name","batch"], frm.class);	
		//frm.toggle_reqd(["admission_number","date_of_joining","course_name","batch"], frm.class);
		//frm.toggle_reqd(["event_type","datetime","primary_mua","secondary_mua"], frm.event_type);
		if(doc_value.event_type !=undefined)
			doc_value.event_type ='';
		if(doc_value.datetime !=undefined)
			doc_value.datetime ='';
		if(doc_value.primary_mua !=undefined)
			doc_value.primary_mua ='';
		if(doc_value.secondary_mua !=undefined)
			doc_value.secondary_mua ='';			
		frm.toggle_display(["event_type","datetime","primary_mua","secondary_mua"], frm.event_type);
	},
	toggle_bridal_makeup_fields: function (frm){
		//console.log('test....')
		//debugger;
		doc_value=frm.doc;
		//console.log('frm.event_type: ', frm.event_type);
		//console.log('frm.class: ', frm.class);
		frm.toggle_display(["event_type","datetime","primary_mua","secondary_mua"], frm.event_type);
		//frm.toggle_reqd(["event_type","datetime","primary_mua","secondary_mua"], frm.event_type);
		//frm.toggle_reqd(["admission_number","date_of_joining","course_name","batch"], frm.class);
		
		if(doc_value.admission_number !=undefined)
			doc_value.admission_number='';
		if(doc_value.course_name !=undefined)
			doc_value.course_name='';
		if(doc_value.date_of_joining !=undefined)
			doc_value.date_of_joining='';
		if(doc_value.batch !=undefined)
			doc_value.batch='';

		frm.toggle_display(["admission_number","date_of_joining","course_name","batch"], frm.class);
	},
	update_total: function (frm) {
		let total = 0;
		let total_qty = 0;
		let net_total = 0;
		frm.doc.products.forEach((d) => {
			total += d.amount;
			total_qty += d.qty;
			net_total += d.net_amount;
		});

		frappe.model.set_value(frm.doctype, frm.docname, "total", total);
		frappe.model.set_value(
			frm.doctype,
			frm.docname,
			"net_total",
			net_total || total
		);
	}
});

frappe.ui.form.on("CRM Products", {
	products_add: function (frm, cdt, cdn) {
		frm.trigger("update_total");
	},
	products_remove: function (frm, cdt, cdn) {
		frm.trigger("update_total");
	},
	product_code: function (frm, cdt, cdn) {
		let d = frappe.get_doc(cdt, cdn);
		frappe.model.set_value(cdt, cdn, "product_name", d.product_code);
	},
	rate: function (frm, cdt, cdn) {
		let d = frappe.get_doc(cdt, cdn);
		if (d.rate && d.qty) {
			frappe.model.set_value(cdt, cdn, "amount", d.rate * d.qty);
		}
		frm.trigger("update_total");
	},
	qty: function (frm, cdt, cdn) {
		let d = frappe.get_doc(cdt, cdn);
		if (d.rate && d.qty) {
			frappe.model.set_value(cdt, cdn, "amount", d.rate * d.qty);
		}
		frm.trigger("update_total");
	},
	discount_percentage: function (frm, cdt, cdn) {
		let d = frappe.get_doc(cdt, cdn);
		if (d.discount_percentage && d.amount) {
			discount_amount = (d.discount_percentage / 100) * d.amount;
			frappe.model.set_value(
				cdt,
				cdn,
				"discount_amount",
				discount_amount
			);
			frappe.model.set_value(
				cdt,
				cdn,
				"net_amount",
				d.amount - discount_amount
			);
		}
		frm.trigger("update_total");
	}
});
