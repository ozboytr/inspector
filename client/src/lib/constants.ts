import { InspectorConfig } from "./configurationTypes";
import packageJson from "../../package.json";

// Client identity for MCP connections
export const CLIENT_IDENTITY = (() => {
  const [, name = packageJson.name] = packageJson.name.split("/");
  const version = packageJson.version;
  return { name, version };
})();

// OAuth-related session storage keys
export const SESSION_KEYS = {
  CODE_VERIFIER: "mcp_code_verifier",
  SERVER_URL: "mcp_server_url",
  TOKENS: "mcp_tokens",
  CLIENT_INFORMATION: "mcp_client_information",
  PREREGISTERED_CLIENT_INFORMATION: "mcp_preregistered_client_information",
  SERVER_METADATA: "mcp_server_metadata",
  AUTH_DEBUGGER_STATE: "mcp_auth_debugger_state",
  SCOPE: "mcp_scope",
} as const;

// Generate server-specific session storage keys
export const getServerSpecificKey = (
  baseKey: string,
  serverUrl?: string,
): string => {
  if (!serverUrl) return baseKey;
  return `[${serverUrl}] ${baseKey}`;
};

export type ConnectionStatus =
  | "disconnected"
  | "connected"
  | "error"
  | "error-connecting-to-proxy";

export const DEFAULT_MCP_PROXY_LISTEN_PORT = "6277";

/**
 * JSON-RPC error code when the inspector proxy cannot complete a forward to the upstream MCP server.
 * **-32099** — high end of JSON-RPC’s -32000..-32099 server-error band to avoid MCP-assigned codes
 * (see comment on `server/src/mcpProxy.ts` `MCP_PROXY_TRANSPORT_ERROR_CODE`). Duplicated like
 * `DEFAULT_MCP_PROXY_LISTEN_PORT`. Keep in sync with the server value;
 * `src/lib/__tests__/mcpProxyTransportErrorCode.test.ts` fails if they drift.
 */
export const MCP_PROXY_TRANSPORT_ERROR_CODE = -32099;

/**
 * Default configuration for the MCP Inspector, Currently persisted in local_storage in the Browser.
 * Future plans: Provide json config file + Browser local_storage to override default values
 **/
export const DEFAULT_INSPECTOR_CONFIG: InspectorConfig = {
  MCP_SERVER_REQUEST_TIMEOUT: {
    label: "İstek Zaman Aşımı",
    description:
      "İstemci tarafı zaman aşımı (ms) - Inspector bu süreden sonra istekleri iptal eder",
    value: 300000, // 5 minutes - increased to support elicitation and other long-running tools
    is_session_item: false,
  },
  MCP_REQUEST_TIMEOUT_RESET_ON_PROGRESS: {
    label: "İlerleme Durumunda Zaman Aşımını Sıfırla",
    description: "İlerleme bildirimlerinde zaman aşımını sıfırla",
    value: true,
    is_session_item: false,
  },
  MCP_REQUEST_MAX_TOTAL_TIMEOUT: {
    label: "Maksimum Toplam Zaman Aşımı",
    description:
      "MCP sunucusuna gönderilen istekler için maksimum toplam zaman aşımı (ms) (İlerleme bildirimleriyle kullanın)",
    value: 60000,
    is_session_item: false,
  },
  MCP_PROXY_FULL_ADDRESS: {
    label: "Inspector Proxy Adresi",
    description:
      "MCP Inspector Proxy'yi varsayılan olmayan bir adreste çalıştırıyorsanız bunu ayarlayın. Örnek: http://10.1.1.22:5577",
    value: "",
    is_session_item: false,
  },
  MCP_PROXY_AUTH_TOKEN: {
    label: "Proxy Oturum Belirteci",
    description:
      "MCP Proxy Sunucusuyla kimlik doğrulamak için oturum belirteci (başlangıçta proxy konsolunda gösterilir)",
    value: "",
    is_session_item: true,
  },
  MCP_TASK_TTL: {
    label: "Görev TTL'si",
    description:
      "Yeni oluşturulan görevler için milisaniye cinsinden varsayılan Yaşam Süresi (TTL)",
    value: 60000,
    is_session_item: false,
  },
} as const;
