import { scope } from "arktype";

export const JsonScope = scope({
  JsonPrimitive: "string | number | boolean | null",
  JsonObject: "Record<string, JsonValue>",
  JsonArray: "JsonValue[]",
  JsonStructure: "JsonObject | JsonArray",
  JsonValue: "JsonPrimitive | JsonStructure",
});

export const JsonModule = JsonScope.export();

export const JsonPrimitiveSchema = JsonModule.JsonPrimitive;
export type JsonPrimitive = typeof JsonPrimitiveSchema.infer;

export const JsonObjectSchema = JsonModule.JsonObject;
export type JsonObject = typeof JsonObjectSchema.infer;

export const JsonArraySchema = JsonModule.JsonArray;
export type JsonArray = typeof JsonArraySchema.infer;

export const JsonStructureSchema = JsonModule.JsonStructure;
export type JsonStructure = typeof JsonStructureSchema.infer;

export const JsonValueSchema = JsonModule.JsonValue;
export type JsonValue = typeof JsonValueSchema.infer;
