"""Serveur MCP local exposant un calcul sur du texte fourni par le client."""
import json
import sys

VERSIONS = {"2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"}
TOOL = {
    "name": "count_words",
    "description": "Compte les mots et caractères du texte fourni.",
    "inputSchema": {
        "type": "object",
        "properties": {"text": {"type": "string", "maxLength": 10000}},
        "required": ["text"],
        "additionalProperties": False,
    },
    "annotations": {"readOnlyHint": True, "openWorldHint": False},
}


class Bridge:
    def __init__(self):
        self.initialized = False
        self.version = None

    def request(self, packet):
        if not isinstance(packet, dict) or packet.get("jsonrpc") != "2.0":
            return self.error(None, -32600, "Invalid Request")
        method = packet.get("method")
        params = packet.get("params", {})
        caller = packet.get("id")
        if not isinstance(method, str):
            return self.error(caller, -32600, "Invalid Request")
        if "id" not in packet:
            if method == "notifications/initialized" and self.version is not None:
                self.initialized = True
            return None
        if not isinstance(params, dict):
            return self.error(caller, -32602, "Invalid params")
        if method == "initialize":
            version = params.get("protocolVersion")
            if not isinstance(version, str):
                return self.error(caller, -32602, "protocolVersion required")
            self.version = version if version in VERSIONS else "2025-11-25"
            self.initialized = False
            result = {
                "protocolVersion": self.version,
                "capabilities": {"tools": {}},
                "serverInfo": {"name": "jnm-mcp-bridge", "version": "0.1.0"},
            }
        elif method == "ping":
            result = {}
        elif not self.initialized:
            return self.error(caller, -32002, "MCP initialization required")
        elif method == "tools/list":
            result = {"tools": [TOOL]}
        elif method == "tools/call" and params.get("name") == TOOL["name"]:
            arguments = params.get("arguments")
            if (not isinstance(arguments, dict) or set(arguments) != {"text"} or
                    not isinstance(arguments["text"], str) or len(arguments["text"]) > 10000):
                return self.error(caller, -32602, "Invalid text argument")
            text = arguments["text"]
            metric = json.dumps({"words": len(text.split()), "characters": len(text)})
            result = {"content": [{"type": "text", "text": metric}]}
        elif method == "tools/call":
            return self.error(caller, -32602, "Unknown tool")
        else:
            return self.error(caller, -32601, "Method not found")
        return {"jsonrpc": "2.0", "id": caller, "result": result}

    @staticmethod
    def error(caller, code, message):
        return {"jsonrpc": "2.0", "id": caller, "error": {"code": code, "message": message}}


def main():
    bridge = Bridge()
    for line in sys.stdin.buffer:
        try:
            packet = json.loads(line.decode("utf-8"))
        except (ValueError, UnicodeError):
            response = bridge.error(None, -32700, "Parse error")
        else:
            response = bridge.request(packet)
        if response is not None:
            print(json.dumps(response, ensure_ascii=True), flush=True)


if __name__ == "__main__":
    main()

