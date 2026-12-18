import { type, scope } from "arktype";

export const AnyBaseErrorCodeSchema = type("string.nonblank");

export const AnyBaseErrorMetaSchema = type("Record<string, unknown> | null");
export type AnyBaseErrorMeta = typeof AnyBaseErrorMetaSchema.infer;

export const BaseErrorCoreSchema = type.generic(
  ["tCode", AnyBaseErrorCodeSchema],
  ["tMeta", AnyBaseErrorMetaSchema],
)({
  code: "tCode",
  message: "string",
  meta: "tMeta",
});

export const AnyBaseErrorCoreSchema = BaseErrorCoreSchema(
  AnyBaseErrorCodeSchema,
  AnyBaseErrorMetaSchema,
);
export type AnyBaseErrorCore = typeof AnyBaseErrorCoreSchema.infer;

export const ResultScope = scope({
  AnyBaseErrorCore: AnyBaseErrorCoreSchema,
  "Success<TData>": {
    success: "true",
    data: "TData",
  },
  "Failure<TError extends AnyBaseErrorCore>": {
    success: "false",
    error: "TError",
  },
  "Result<TData, TError extends AnyBaseErrorCore>":
    "Success<TData> | Failure<TError>",
  // ResultDetails: {
  //   source: "string",
  //   "input?": "unknown",
  //   "children?": "DetailedResult<unknown, AnyBaseErrorCore>[]",
  // },
  // "DetailedSuccess<TData>": {
  //   "...": "Success<TData>",
  //   details: "ResultDetails",
  // },
  // "DetailedFailure<TError extends AnyBaseErrorCore>": {
  //   "...": "Failure<TError>",
  //   details: "ResultDetails",
  // },
  // "DetailedResult<TData, TError extends AnyBaseErrorCore>":
  //   "DetailedSuccess<TData> | DetailedFailure<TError>",
});
