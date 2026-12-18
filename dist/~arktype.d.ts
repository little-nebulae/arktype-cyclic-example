// the shapes of this build's Types, Scopes and Modules
export type JsonScope = {
    JsonPrimitive: JsonPrimitiveSchema;
    JsonObject: JsonObjectSchema;
    JsonArray: JsonArraySchema;
    JsonStructure: JsonStructureSchema;
    JsonValue: JsonValueSchema;
};
export type JsonModule = {
    JsonPrimitive: JsonPrimitiveSchema;
    JsonObject: JsonObjectSchema;
    JsonArray: JsonArraySchema;
    JsonStructure: JsonStructureSchema;
    JsonValue: JsonValueSchema;
};
export type JsonPrimitiveSchema = string | number | boolean | null;
export type JsonObjectSchema = {
    [k: string]: JsonValueSchema;
};
export type JsonArraySchema = JsonValueSchema[];
export type JsonStructureSchema = JsonArraySchema | JsonObjectSchema;
export type JsonValueSchema = string | number | boolean | JsonArraySchema | JsonObjectSchema | null;
export type AnyBaseErrorMetaSchema = {
    [k: string]: unknown;
} | null;
export type AnyBaseErrorCoreSchema = {
    code: string;
    message: string;
    meta: AnyBaseErrorMetaSchema;
};
