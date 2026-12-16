import { type } from "arktype";
// src/json.ts
const JsonModule = type.module({
	JsonPrimitive: "string | number | boolean | null",
	JsonObject: "Record<string, JsonValue>",
	JsonArray: "JsonValue[]",
	JsonStructure: "JsonObject | JsonArray",
	JsonValue: "JsonPrimitive | JsonStructure"
});
const JsonPrimitiveSchema = JsonModule.JsonPrimitive;
const JsonObjectSchema = JsonModule.JsonObject;
const JsonArraySchema = JsonModule.JsonArray;
const JsonStructureSchema = JsonModule.JsonStructure;
const JsonValueSchema = JsonModule.JsonValue;
export { JsonArraySchema, JsonModule, JsonObjectSchema, JsonPrimitiveSchema, JsonStructureSchema, JsonValueSchema };
