"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KuttApi = void 0;

class KuttApi {
  constructor() {
    this.name = "kuttApi";
    this.displayName = "Kutt API";
    this.documentationUrl = "https://github.com/helbertparanhos/kutt";
    this.properties = [
      {
        displayName: "API Key",
        name: "apiKey",
        type: "string",
        typeOptions: { password: true },
        default: "",
        required: true,
      },
      {
        displayName: "Base URL",
        name: "baseUrl",
        type: "string",
        default: "https://links.stratacademy.com.br",
        description: "URL da sua instância Kutt (sem barra no final)",
        required: true,
      },
    ];
  }
}

exports.KuttApi = KuttApi;
