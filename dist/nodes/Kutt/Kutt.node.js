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
      credentials: [
        {
          name: "kuttApi",
          required: true,
        },
      ],
      properties: [
        // RESOURCE
        {
          displayName: "Resource",
          name: "resource",
          type: "options",
          noDataExpression: true,
          options: [
            { name: "Link", value: "link" },
            { name: "Stats", value: "stats" },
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
            {
              name: "Create",
              value: "create",
              description: "Create a short link",
              action: "Create a link",
            },
            {
              name: "Create Bulk",
              value: "createBulk",
              description: "Create up to 50 links at once",
              action: "Create bulk links",
            },
            {
              name: "Delete",
              value: "delete",
              description: "Delete a link",
              action: "Delete a link",
            },
            {
              name: "Export",
              value: "export",
              description: "Export all links as JSON",
              action: "Export all links",
            },
            {
              name: "Get",
              value: "get",
              description: "Get a specific link by ID",
              action: "Get a link",
            },
            {
              name: "Get Stats",
              value: "getStats",
              description: "Get click stats for a link",
              action: "Get link stats",
            },
            {
              name: "List",
              value: "list",
              description: "List all links",
              action: "List links",
            },
            {
              name: "Update",
              value: "update",
              description: "Update a link",
              action: "Update a link",
            },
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
            {
              name: "Global",
              value: "global",
              description: "Get global stats for your account",
              action: "Get global stats",
            },
          ],
          default: "global",
        },

        // ── FIELDS ───────────────────────────────────────────────────

        // target (create)
        {
          displayName: "Target URL",
          name: "target",
          type: "string",
          displayOptions: {
            show: { resource: ["link"], operation: ["create"] },
          },
          default: "",
          required: true,
          description: "The URL to shorten",
        },

        // id (get, delete, update, getStats)
        {
          displayName: "Link ID",
          name: "id",
          type: "string",
          displayOptions: {
            show: {
              resource: ["link"],
              operation: ["get", "delete", "update", "getStats"],
            },
          },
          default: "",
          required: true,
          description: "UUID of the link",
        },

        // additional fields for create
        {
          displayName: "Additional Fields",
          name: "additionalFields",
          type: "collection",
          placeholder: "Add Field",
          default: {},
          displayOptions: {
            show: { resource: ["link"], operation: ["create"] },
          },
          options: [
            {
              displayName: "Custom Slug",
              name: "customurl",
              type: "string",
              default: "",
              description: "Custom short URL slug",
            },
            {
              displayName: "Description",
              name: "description",
              type: "string",
              default: "",
            },
            {
              displayName: "Expire In",
              name: "expire_in",
              type: "string",
              default: "",
              description: 'e.g. "1h", "7 days", "30m"',
            },
            {
              displayName: "Password",
              name: "password",
              type: "string",
              typeOptions: { password: true },
              default: "",
            },
          ],
        },

        // update fields
        {
          displayName: "Update Fields",
          name: "updateFields",
          type: "collection",
          placeholder: "Add Field",
          default: {},
          displayOptions: {
            show: { resource: ["link"], operation: ["update"] },
          },
          options: [
            {
              displayName: "New Slug",
              name: "address",
              type: "string",
              default: "",
            },
            {
              displayName: "Target URL",
              name: "target",
              type: "string",
              default: "",
            },
            {
              displayName: "Description",
              name: "description",
              type: "string",
              default: "",
            },
            {
              displayName: "Expire In",
              name: "expire_in",
              type: "string",
              default: "",
            },
          ],
        },

        // bulk links
        {
          displayName: "Links (JSON)",
          name: "bulkLinks",
          type: "json",
          displayOptions: {
            show: { resource: ["link"], operation: ["createBulk"] },
          },
          default:
            '[{"target":"https://example.com"},{"target":"https://github.com","description":"GitHub"}]',
          description:
            'Array of link objects. Each must have "target". Optional: "description", "customurl".',
        },

        // list options
        {
          displayName: "Return All",
          name: "returnAll",
          type: "boolean",
          displayOptions: {
            show: { resource: ["link"], operation: ["list"] },
          },
          default: false,
          description: "Whether to return all results or only up to a limit",
        },
        {
          displayName: "Limit",
          name: "limit",
          type: "number",
          typeOptions: { minValue: 1 },
          displayOptions: {
            show: {
              resource: ["link"],
              operation: ["list"],
              returnAll: [false],
            },
          },
          default: 10,
        },

        // stats date filter
        {
          displayName: "From Date",
          name: "from",
          type: "string",
          displayOptions: {
            show: { resource: ["link"], operation: ["getStats"] },
          },
          default: "",
          description: "Filter stats from this date (YYYY-MM-DD)",
        },
        {
          displayName: "To Date",
          name: "to",
          type: "string",
          displayOptions: {
            show: { resource: ["link"], operation: ["getStats"] },
          },
          default: "",
          description: "Filter stats up to this date (YYYY-MM-DD)",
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
      if (body) {
        options.body = JSON.stringify(body);
      }
      const response = await this.helpers.httpRequest(options);
      return response;
    };

    for (let i = 0; i < items.length; i++) {
      try {
        let responseData;

        if (resource === "link") {
          if (operation === "create") {
            const target = this.getNodeParameter("target", i);
            const additional = this.getNodeParameter("additionalFields", i);
            responseData = await request("POST", "/links", {
              target,
              ...additional,
            });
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
            const all = await request("GET", "/links?limit=100&skip=0");
            const found = (all.data || []).find((l) => l.id === id);
            responseData = found || { error: "Link not found" };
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
            let path = `/links/${id}/stats`;
            const params = [];
            if (from) params.push(`from=${from}`);
            if (to) params.push(`to=${to}`);
            if (params.length) path += "?" + params.join("&");
            responseData = await request("GET", path);
          } else if (operation === "export") {
            responseData = await request("GET", "/links/export?format=json");
          }
        } else if (resource === "stats") {
          if (operation === "global") {
            responseData = await request("GET", "/stats");
          }
        }

        if (Array.isArray(responseData)) {
          returnData.push(...responseData.map((d) => ({ json: d })));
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
