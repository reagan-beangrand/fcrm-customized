import frappe


@frappe.whitelist()
def create_lead_api():
    data = frappe.form_dict

    if not data.get("email") or not data.get("name"):
        frappe.throw("Missing required fields: 'email' and 'name'")

    existing_lead = frappe.db.exists("CRM Lead", {"email": data["email"]})
    if existing_lead:
        frappe.response["message"] = f"Lead already exists: {existing_lead}"
    else:
        lead = frappe.get_doc({
            "doctype": "CRM Lead",
            "first_name": data["name"],
            "email": data["email"],
            "status": "New",
            "source": "API"
    })
    lead.insert(ignore_permissions=True)
    frappe.response["message"] = f"Lead created: {lead.name}"