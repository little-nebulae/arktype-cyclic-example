import { scope, type } from "arktype";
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
// src/result.ts
const AnyBaseErrorCodeSchema = type("string.nonblank");
const AnyBaseErrorMetaSchema = type("Record<string, unknown> | null");
const BaseErrorCoreSchema = type.generic(["tCode", AnyBaseErrorCodeSchema], ["tMeta", AnyBaseErrorMetaSchema])({
	code: "tCode",
	message: "string",
	meta: "tMeta"
});
const AnyBaseErrorCoreSchema = BaseErrorCoreSchema(AnyBaseErrorCodeSchema, AnyBaseErrorMetaSchema);
const ResultScope = scope({
	AnyBaseErrorCore: AnyBaseErrorCoreSchema,
	"Success<TData>": {
		success: "true",
		data: "TData"
	},
	"Failure<TError extends AnyBaseErrorCore>": {
		success: "false",
		error: "TError"
	},
	"Result<TData, TError extends AnyBaseErrorCore>": "Success<TData> | Failure<TError>"
});
export { AnyBaseErrorCodeSchema, AnyBaseErrorCoreSchema, AnyBaseErrorMetaSchema, BaseErrorCoreSchema, JsonArraySchema, JsonModule, JsonObjectSchema, JsonPrimitiveSchema, JsonScope, JsonStructureSchema, JsonValueSchema, ResultScope };
