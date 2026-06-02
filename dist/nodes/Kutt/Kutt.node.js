"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Kutt = void 0;

class Kutt {
  constructor() {
    this.description = {
      displayName: "Kutt",
      name: "kutt",
      icon: "file:kutt.svg",
      group: ["transform"],
      version: 1,
      subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
      description: "Interact with Kutt URL shortener API",
      defaults: { name: "Kutt" },
      inputs: ["main"],
      outputs: ["main"],
      credentials: [{ name: "kuttApi", required: true }],
      properties: [
        // ── RESOURCE ─────────────────────────────────────────────────
        {
          displayName: "Resource",
          name: "resource",
          type: "options",
          noDataExpression: true,
          options: [
            { name: "Link", value: "link" },
            { name: "Stats", value: "stats" },
            { name: "UTM Preset", value: "utmPreset" },
          ],
          default: "link",
        },

        // ── LINK OPERATIONS ──────────────────────────────────────────
        {
          displayName: "Operation",
          name: "operation",
          type: "options",
          noDataExpression: true,
          displayOptions: { show: { resource: ["link"] } },
          options: [
            { name: "Create",      value: "create",      description: "Create a short link",           action: "Create a link" },
            { name: "Create Bulk", value: "createBulk",  description: "Create up to 50 links at once", action: "Create bulk links" },
            { name: "Delete",      value: "delete",      description: "Delete a link",                 action: "Delete a link" },
            { name: "Export",      value: "export",      description: "Export all links as JSON",      action: "Export all links" },
            { name: "Get",         value: "get",         description: "Get a link by its UUID",        action: "Get a link" },
            { name: "Get Stats",   value: "getStats",    description: "Get click stats for a link",    action: "Get link stats" },
            { name: "List",        value: "list",        description: "List all links",                action: "List links" },
            { name: "Update",      value: "update",      description: "Update a link",                 action: "Update a link" },
          ],
          default: "create",
        },

        // ── STATS OPERATIONS ─────────────────────────────────────────
        {
          displayName: "Operation",
          name: "operation",
          type: "options",
          noDataExpression: true,
          displayOptions: { show: { resource: ["stats"] } },
          options: [
            { name: "Global", value: "global", description: "Get global stats for your account", action: "Get global stats" },
          ],
          default: "global",
        },

        // ── UTM PRESET OPERATIONS ─────────────────────────────────────
        {
          displayName: "Operation",
          name: "operation",
          type: "options",
          noDataExpression: true,
          displayOptions: { show: { resource: ["utmPreset"] } },
          options: [
            { name: "List",          value: "list",          description: "List all presets and campaign history", action: "List UTM presets" },
            { name: "Create",        value: "create",        description: "Create a new UTM preset",               action: "Create UTM preset" },
            { name: "Delete",        value: "delete",        description: "Delete a UTM preset",                   action: "Delete UTM preset" },
            { name: "Save Campaign", value: "saveCampaign",  description: "Save a campaign name to history",       action: "Save campaign to history" },
          ],
          default: "list",
        },

        // ── LINK FIELDS ───────────────────────────────────────────────
        {
          displayName: "Target URL",
          name: "target",
          type: "string",
          displayOptions: { show: { resource: ["link"], operation: ["create"] } },
          default: "",
          required: true,
          description: "The URL to shorten",
        },
        {
          displayName: "Link ID (UUID)",
          name: "id",
          type: "string",
          displayOptions: { show: { resource: ["link"], operation: ["get", "delete", "update", "getStats"] } },
          default: "",
          required: true,
          description: "UUID of the link",
        },
        {
          displayName: "Additional Fields",
          name: "additionalFields",
          type: "collection",
          placeholder: "Add Field",
          default: {},
          displayOptions: { show: { resource: ["link"], operation: ["create"] } },
          options: [
            { displayName: "Custom Slug",  name: "customurl",    type: "string",  default: "" },
            { displayName: "Description",  name: "description",  type: "string",  default: "" },
            { displayName: "Expire In",    name: "expire_in",    type: "string",  default: "", description: 'e.g. "1h", "7 days"' },
            { displayName: "Password",     name: "password",     type: "string",  typeOptions: { password: true }, default: "" },
          ],
        },
        {
          displayName: "UTM Parameters",
          name: "utmParams",
          type: "collection",
          placeholder: "Add UTM",
          default: {},
          displayOptions: { show: { resource: ["link"], operation: ["create"] } },
          options: [
            { displayName: "Campaign (utm_campaign)", name: "utm_campaign", type: "string", default: "", description: "Campaign name" },
            { displayName: "Content (utm_content)",   name: "utm_content",  type: "string", default: "", description: "Differentiates creatives" },
            { displayName: "Medium (utm_medium)",     name: "utm_medium",   type: "string", default: "", description: "Marketing medium (social, cpc, email...)" },
            { displayName: "Source (utm_source)",     name: "utm_source",   type: "string", default: "", description: "Traffic source (instagram, google...)" },
            { displayName: "Term (utm_term)",         name: "utm_term",     type: "string", default: "", description: "Paid keyword (Google Ads)" },
          ],
        },
        {
          displayName: "Update Fields",
          name: "updateFields",
          type: "collection",
          placeholder: "Add Field",
          default: {},
          displayOptions: { show: { resource: ["link"], operation: ["update"] } },
          options: [
            { displayName: "New Slug",    name: "address",     type: "string", default: "" },
            { displayName: "Target URL",  name: "target",      type: "string", default: "" },
            { displayName: "Description", name: "description", type: "string", default: "" },
            { displayName: "Expire In",   name: "expire_in",   type: "string", default: "" },
          ],
        },
        {
          displayName: "Links (JSON)",
          name: "bulkLinks",
          type: "json",
          displayOptions: { show: { resource: ["link"], operation: ["createBulk"] } },
          default: '[{"target":"https://example.com"},{"target":"https://github.com","description":"GitHub"}]',
          description: 'Array with "target" (required), "description", "customurl" (optional)',
        },
        {
          displayName: "Return All",
          name: "returnAll",
          type: "boolean",
          displayOptions: { show: { resource: ["link"], operation: ["list"] } },
          default: false,
        },
        {
          displayName: "Limit",
          name: "limit",
          type: "number",
          typeOptions: { minValue: 1 },
          displayOptions: { show: { resource: ["link"], operation: ["list"], returnAll: [false] } },
          default: 10,
        },
        {
          displayName: "From Date",
          name: "from",
          type: "string",
          displayOptions: { show: { resource: ["link"], operation: ["getStats"] } },
          default: "",
          description: "Filter stats from this date (YYYY-MM-DD)",
        },
        {
          displayName: "To Date",
          name: "to",
          type: "string",
          displayOptions: { show: { resource: ["link"], operation: ["getStats"] } },
          default: "",
          description: "Filter stats up to this date (YYYY-MM-DD)",
        },

        // ── UTM PRESET FIELDS ─────────────────────────────────────────
        {
          displayName: "Preset ID",
          name: "presetId",
          type: "string",
          displayOptions: { show: { resource: ["utmPreset"], operation: ["delete"] } },
          default: "",
          required: true,
          description: "ID of the preset to delete",
        },
        {
          displayName: "Campaign Name",
          name: "campaignName",
          type: "string",
          displayOptions: { show: { resource: ["utmPreset"], operation: ["saveCampaign"] } },
          default: "",
          required: true,
        },
        {
          displayName: "Preset Name",
          name: "presetName",
          type: "string",
          displayOptions: { show: { resource: ["utmPreset"], operation: ["create"] } },
          default: "",
          required: true,
          description: "Display name for this preset",
        },
        {
          displayName: "Preset UTM Fields",
          name: "presetUtmFields",
          type: "collection",
          placeholder: "Add UTM Field",
          default: {},
          displayOptions: { show: { resource: ["utmPreset"], operation: ["create"] } },
          options: [
            { displayName: "Source",   name: "utm_source",   type: "string", default: "" },
            { displayName: "Medium",   name: "utm_medium",   type: "string", default: "" },
            { displayName: "Campaign", name: "utm_campaign", type: "string", default: "" },
            { displayName: "Content",  name: "utm_content",  type: "string", default: "" },
            { displayName: "Term",     name: "utm_term",     type: "string", default: "" },
          ],
        },
      ],
    };
  }

  async execute() {
    const items = this.getInputData();
    const returnData = [];

    const credentials = await this.getCredentials("kuttApi");
    const baseUrl = String(credentials.baseUrl).replace(/\/$/, "");
    const apiKey = String(credentials.apiKey);

    const resource = this.getNodeParameter("resource", 0);
    const operation = this.getNodeParameter("operation", 0);

    const request = async (method, path, body) => {
      const options = {
        method,
        url: `${baseUrl}/api/v2${path}`,
        headers: {
          "X-Api-Key": apiKey,
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
      };
      if (body) options.body = JSON.stringify(body);
      return this.helpers.httpRequest(options);
    };

    // Merge UTM params into a URL string
    const applyUtm = (target, utmParams) => {
      if (!utmParams || !Object.keys(utmParams).some(k => utmParams[k])) return target;
      try {
        const base = /^https?:\/\//i.test(target) ? target : "https://" + target;
        const url = new URL(base);
        ["utm_source","utm_medium","utm_campaign","utm_content","utm_term"].forEach(k => {
          if (utmParams[k]) url.searchParams.set(k, utmParams[k]);
        });
        return url.toString();
      } catch { return target; }
    };

    for (let i = 0; i < items.length; i++) {
      try {
        let responseData;

        // ── LINK ─────────────────────────────────────────────────────
        if (resource === "link") {
          if (operation === "create") {
            const target = this.getNodeParameter("target", i);
            const additional = this.getNodeParameter("additionalFields", i);
            const utmParams = this.getNodeParameter("utmParams", i);
            const finalTarget = applyUtm(target, utmParams);
            responseData = await request("POST", "/links", { target: finalTarget, ...additional });

          } else if (operation === "createBulk") {
            const raw = this.getNodeParameter("bulkLinks", i);
            const links = typeof raw === "string" ? JSON.parse(raw) : raw;
            responseData = await request("POST", "/links/bulk", { links });

          } else if (operation === "list") {
            const returnAll = this.getNodeParameter("returnAll", i);
            const limit = returnAll ? 100 : this.getNodeParameter("limit", i);
            const result = await request("GET", `/links?limit=${limit}&skip=0`);
            responseData = result.data || result;

          } else if (operation === "get") {
            const id = this.getNodeParameter("id", i);
            responseData = await request("GET", `/links/${id}`);

          } else if (operation === "update") {
            const id = this.getNodeParameter("id", i);
            const fields = this.getNodeParameter("updateFields", i);
            responseData = await request("PATCH", `/links/${id}`, fields);

          } else if (operation === "delete") {
            const id = this.getNodeParameter("id", i);
            responseData = await request("DELETE", `/links/${id}`);

          } else if (operation === "getStats") {
            const id = this.getNodeParameter("id", i);
            const from = this.getNodeParameter("from", i);
            const to = this.getNodeParameter("to", i);
            const params = [];
            if (from) params.push(`from=${from}`);
            if (to) params.push(`to=${to}`);
            const qs = params.length ? "?" + params.join("&") : "";
            responseData = await request("GET", `/links/${id}/stats${qs}`);

          } else if (operation === "export") {
            responseData = await request("GET", "/links/export?format=json");
          }

        // ── STATS ────────────────────────────────────────────────────
        } else if (resource === "stats") {
          if (operation === "global") {
            responseData = await request("GET", "/stats");
          }

        // ── UTM PRESET ───────────────────────────────────────────────
        } else if (resource === "utmPreset") {
          if (operation === "list") {
            responseData = await request("GET", "/utm-presets");

          } else if (operation === "create") {
            const name = this.getNodeParameter("presetName", i);
            const fields = this.getNodeParameter("presetUtmFields", i);
            responseData = await request("POST", "/utm-presets", { name, ...fields });

          } else if (operation === "delete") {
            const id = this.getNodeParameter("presetId", i);
            responseData = await request("DELETE", `/utm-presets/${id}`);

          } else if (operation === "saveCampaign") {
            const campaign = this.getNodeParameter("campaignName", i);
            responseData = await request("POST", "/utm-presets/campaigns", { campaign });
          }
        }

        if (Array.isArray(responseData)) {
          returnData.push(...responseData.map(d => ({ json: d })));
        } else {
          returnData.push({ json: responseData });
        }

      } catch (error) {
        if (this.continueOnFail()) {
          returnData.push({ json: { error: error.message } });
          continue;
        }
        throw error;
      }
    }

    return [returnData];
  }
}

exports.Kutt = Kutt;
