// The six AI automation studies (lib/designStudies.ts): a cover and one close-up each, showing the example told on the page.
import { crmCover, crmDetail } from "./crm/crm.mjs";
import { driverCover, driverDetail } from "./driver/driver.mjs";
import { gatewayCover, gatewayDetail } from "./gateway/gateway.mjs";
import { incidentCover, incidentDetail } from "./incident/incident.mjs";
import { invoiceCover, invoiceDetail } from "./invoice/invoice.mjs";
import { rescueCover, rescueDetail } from "./rescue/rescue.mjs";

const COVER = [1200, 900];

/* 1. Incident investigator: the canvas screens, in incident/ */

/* 2. Call to CRM: the canvas screens, in crm/ */

/* 3. Driver onboarding: the canvas screens, in driver/ */

/* 4. Invoices: the canvas screens, in invoice/ */

/* 5. Delivery rescue: the canvas screens, in rescue/ */

/* 6. Safe AI gateway: the canvas screens, in gateway/ */

const C = "case-studies/";
export const ai = [
  [`${C}autonomous-incident-investigator-cover`, incidentCover, 2400], [`${C}autonomous-incident-investigator-detail`, incidentDetail, 2400],
  [`${C}call-to-crm-agent-cover`, crmCover, 2400], [`${C}call-to-crm-agent-detail`, crmDetail, 2400],
  [`${C}self-healing-driver-onboarding-cover`, driverCover, 2400], [`${C}self-healing-driver-onboarding-detail`, driverDetail, 2400],
  [`${C}invoice-and-gst-reconciliation-engine-cover`, invoiceCover, 2400], [`${C}invoice-and-gst-reconciliation-engine-detail`, invoiceDetail, 2400],
  [`${C}delivery-rescue-agent-cover`, rescueCover, 2400], [`${C}delivery-rescue-agent-detail`, rescueDetail, 2400],
  [`${C}safe-ai-gateway-cover`, gatewayCover, 2400], [`${C}safe-ai-gateway-detail`, gatewayDetail, 2400],
].map(([file, html, width]) => ({ file, html, size: COVER, ...(width && { width }) }));
