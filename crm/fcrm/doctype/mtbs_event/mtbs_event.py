# Copyright (c) 2025, Frappe Technologies Pvt. Ltd. and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document
from frappe.utils import now


class MTBSEvent(Document):
	def validate(self):
		if self.event_date < now():
			frappe.throw("You can not select past date in Date")
		elif self.primary_mua == self.secondary_mua:
			frappe.throw("Primary and Secondary MUA should not be same person")
