import { scope } from "arktype";
// src/json.ts
const JsonScope = scope({
	JsonPrimitive: "string | number | boolean | null",
	JsonObject: "Record<string, JsonValue>",
	JsonArray: "JsonValue[]",
	JsonStructure: "JsonObject | JsonArray",
	JsonValue: "JsonPrimitive | JsonStructure"
});
const JsonModule = JsonScope.export();
const JsonPrimitiveSchema = JsonModule.JsonPrimitive;
const JsonObjectSchema = JsonModule.JsonObject;
const JsonArraySchema = JsonModule.JsonArray;
const JsonStructureSchema = JsonModule.JsonStructure;
const JsonValueSchema = JsonModule.JsonValue;
export { JsonArraySchema, JsonModule, JsonObjectSchema, JsonPrimitiveSchema, JsonScope, JsonStructureSchema, JsonValueSchema };
